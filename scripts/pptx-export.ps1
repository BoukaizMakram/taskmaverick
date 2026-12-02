# Exports a PowerPoint deck with PowerPoint itself (COM automation, Windows + Office), so every slide
# is drawn exactly as PowerPoint draws it. Used by lib/industryDeckImport.mjs (the admin dashboard's
# "Upload PowerPoint" at /admin/industries, and `node scripts/industry-deck.mjs`).
#
#   powershell -NoProfile -ExecutionPolicy Bypass -File scripts/pptx-export.ps1 -In deck.pptx -Out <dir> [-Width 2560]
#
# Writes into <dir>:
#   slide-001.png ...   one picture per VISIBLE slide (hidden slides are skipped, as a slide show does)
#   video-001-1.mp4 ... the videos placed on a slide (embedded in a .pptx, or linked), when the browser can play them
#   export.json         the slides' size, PowerPoint's sections and, per slide: its title, its texts, its speaker
#                       notes, its section and where its videos stand (fractions of the slide)
# Prints progress lines on stdout: "TOTAL <n>", "SLIDE <i> <n>", "DONE", or "ERROR <message>" (exit 1).
#
# It never quits a PowerPoint the user has open: it only closes the deck it opened, and quits PowerPoint
# when no other presentation is open in it.

param(
  [Parameter(Mandatory = $true)][string]$In,
  [Parameter(Mandatory = $true)][string]$Out,
  [int]$Width = 2560
)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem

$RNS = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'
$PLAYABLE = @('.mp4', '.m4v', '.webm', '.mov', '.ogv', '.ogg')

function Write-Step([string]$msg) {
  [Console]::Out.WriteLine($msg)
  [Console]::Out.Flush()
}

# A part's path inside the package from a relationship's target, relative to the part's folder.
function Resolve-Part([string]$baseDir, [string]$target) {
  if ($target.StartsWith('/')) { return $target.TrimStart('/') }
  $parts = New-Object System.Collections.Generic.List[string]
  foreach ($p in ($baseDir -split '/')) { if ($p) { $parts.Add($p) } }
  foreach ($p in ($target -split '/')) {
    if ($p -eq '..') { if ($parts.Count -gt 0) { $parts.RemoveAt($parts.Count - 1) } }
    elseif ($p -and $p -ne '.') { $parts.Add($p) }
  }
  return ($parts -join '/')
}

function Read-Entry([string]$name) {
  if (-not $script:zip) { return $null }
  $e = $script:zip.GetEntry($name)
  if (-not $e) { return $null }
  $r = New-Object System.IO.StreamReader($e.Open())
  try { return $r.ReadToEnd() } finally { $r.Dispose() }
}

function Save-Entry([string]$name, [string]$dest) {
  if (-not $script:zip) { return $false }
  $e = $script:zip.GetEntry($name)
  if (-not $e) { return $false }
  [System.IO.Compression.ZipFileExtensions]::ExtractToFile($e, $dest, $true)
  return $true
}

# PowerPoint's text: paragraphs end with CR, line breaks are a vertical tab.
function Clean-Text($t) {
  if ($null -eq $t) { return '' }
  $s = [string]$t
  $s = $s.Replace([string][char]11, "`n").Replace("`r`n", "`n").Replace("`r", "`n")
  return $s.Trim()
}

# The videos of one slide, by shape id: {id: {target, external}}, read from the slide's XML
# (<p:pic> with a p14:media embed or an a:videoFile link) and its relationships.
function Get-SlideVideos($slideId) {
  $map = @{}
  if (-not $script:zip) { return $map }
  $part = $script:slidePath[[string]$slideId]
  if (-not $part) { return $map }
  $cut = $part.LastIndexOf('/')
  $dir = $part.Substring(0, $cut)
  $file = $part.Substring($cut + 1)
  $relsText = Read-Entry "$dir/_rels/$file.rels"
  $xmlText = Read-Entry $part
  if (-not $relsText -or -not $xmlText) { return $map }
  $rels = @{}
  foreach ($r in ([xml]$relsText).SelectNodes("//*[local-name()='Relationship']")) {
    $rels[$r.GetAttribute('Id')] = @{
      target   = $r.GetAttribute('Target')
      external = ($r.GetAttribute('TargetMode') -eq 'External')
      dir      = $dir
    }
  }
  foreach ($pic in ([xml]$xmlText).SelectNodes("//*[local-name()='pic']")) {
    $nv = $pic.SelectSingleNode(".//*[local-name()='cNvPr']")
    if (-not $nv) { continue }
    $rid = $null
    $m = $pic.SelectSingleNode(".//*[local-name()='media']")
    if ($m) { $rid = $m.GetAttribute('embed', $RNS) }
    if (-not $rid) {
      $vf = $pic.SelectSingleNode(".//*[local-name()='videoFile']")
      if ($vf) { $rid = $vf.GetAttribute('link', $RNS) }
    }
    if (-not $rid -or -not $rels.ContainsKey($rid)) { continue }
    $map[[string]$nv.GetAttribute('id')] = $rels[$rid]
  }
  return $map
}

# Copies one video to $Out and returns its file name, or $null when it cannot be played in a browser.
function Save-Video($rel, [string]$base) {
  $target = [string]$rel.target
  if ($rel.external) {
    $src = $target
    try { if ($target -match '^file:') { $src = ([uri]$target).LocalPath } } catch {}
    if (-not [System.IO.Path]::IsPathRooted($src)) { $src = Join-Path (Split-Path -Parent $In) $src }
    if (-not (Test-Path -LiteralPath $src)) { return $null }
    $ext = [System.IO.Path]::GetExtension($src).ToLower()
    if ($PLAYABLE -notcontains $ext) { return $null }
    $name = "$base$ext"
    Copy-Item -LiteralPath $src -Destination (Join-Path $Out $name) -Force
    return $name
  }
  $entry = Resolve-Part $rel.dir $target
  $ext = [System.IO.Path]::GetExtension($entry).ToLower()
  if ($PLAYABLE -notcontains $ext) { return $null }
  $name = "$base$ext"
  if (Save-Entry $entry (Join-Path $Out $name)) { return $name }
  return $null
}

$app = $null
$pres = $null
$script:zip = $null
$script:slidePath = @{}
$code = 0

try {
  $In = (Resolve-Path -LiteralPath $In).Path
  New-Item -ItemType Directory -Force -Path $Out | Out-Null
  $Out = (Resolve-Path -LiteralPath $Out).Path

  # The package (a .pptx is a zip; a binary .ppt is not, and then its videos are left as pictures).
  try {
    $script:zip = [System.IO.Compression.ZipFile]::OpenRead($In)
    $presXml = Read-Entry 'ppt/presentation.xml'
    $presRels = Read-Entry 'ppt/_rels/presentation.xml.rels'
    if ($presXml -and $presRels) {
      $relTarget = @{}
      foreach ($r in ([xml]$presRels).SelectNodes("//*[local-name()='Relationship']")) {
        $relTarget[$r.GetAttribute('Id')] = $r.GetAttribute('Target')
      }
      foreach ($n in ([xml]$presXml).SelectNodes("//*[local-name()='sldId']")) {
        $rid = $n.GetAttribute('id', $RNS)
        if ($relTarget.ContainsKey($rid)) {
          $script:slidePath[[string]$n.GetAttribute('id')] = Resolve-Part 'ppt' $relTarget[$rid]
        }
      }
    }
  } catch {
    if ($script:zip) { $script:zip.Dispose() }
    $script:zip = $null
  }

  $app = New-Object -ComObject PowerPoint.Application
  # Presentations.Open(FileName, ReadOnly, Untitled, WithWindow): read-only, no window.
  $pres = $app.Presentations.Open($In, -1, 0, 0)

  $slideW = [double]$pres.PageSetup.SlideWidth
  $slideH = [double]$pres.PageSetup.SlideHeight
  $pxW = [int]$Width
  $pxH = [int][math]::Round($Width * $slideH / $slideW)

  $sections = @()
  try {
    $sp = $pres.SectionProperties
    for ($i = 1; $i -le $sp.Count; $i++) {
      $sections += [pscustomobject]@{
        name  = [string]$sp.Name($i)
        first = [int]$sp.FirstSlide($i)
        count = [int]$sp.SlidesCount($i)
      }
    }
  } catch {}

  $total = [int]$pres.Slides.Count
  Write-Step "TOTAL $total"
  $slides = @()
  $k = 0
  for ($i = 1; $i -le $total; $i++) {
    $s = $pres.Slides.Item($i)
    $hidden = $false
    try { $hidden = ([int]$s.SlideShowTransition.Hidden -eq -1) } catch {}
    if ($hidden) { Write-Step "SLIDE $i $total"; continue }
    $k++
    $image = 'slide-{0:000}.png' -f $k
    $s.Export((Join-Path $Out $image), 'PNG', $pxW, $pxH)

    $title = ''
    try { if ([int]$s.Shapes.HasTitle -eq -1) { $title = Clean-Text $s.Shapes.Title.TextFrame.TextRange.Text } } catch {}

    $texts = @()
    $videos = @()
    $vmap = $null
    $v = 0
    foreach ($shp in $s.Shapes) {
      try {
        if ([int]$shp.HasTextFrame -eq -1 -and [int]$shp.TextFrame.HasText -eq -1) {
          $t = Clean-Text $shp.TextFrame.TextRange.Text
          if ($t) { $texts += $t }
        }
      } catch {}
      try {
        # msoMedia (16) that is a movie (ppMediaTypeMovie, 3)
        if ([int]$shp.Type -eq 16 -and [int]$shp.MediaType -eq 3) {
          if ($null -eq $vmap) { $vmap = Get-SlideVideos $s.SlideID }
          $rel = $vmap[[string]$shp.Id]
          if ($rel) {
            $v++
            $file = Save-Video $rel ('video-{0:000}-{1}' -f $k, $v)
            if ($file) {
              $videos += [pscustomobject]@{
                file = $file
                x    = [double]$shp.Left / $slideW
                y    = [double]$shp.Top / $slideH
                w    = [double]$shp.Width / $slideW
                h    = [double]$shp.Height / $slideH
              }
            }
          }
        }
      } catch {}
    }

    $notes = ''
    try {
      foreach ($ph in $s.NotesPage.Shapes.Placeholders) {
        # ppPlaceholderBody (2): the speaker notes
        if ([int]$ph.PlaceholderFormat.Type -eq 2) { $notes = Clean-Text $ph.TextFrame.TextRange.Text; break }
      }
    } catch {}

    $section = 0
    try { $section = [int]$s.sectionIndex } catch {}

    $slides += [pscustomobject]@{
      n       = $k
      index   = $i
      image   = $image
      title   = $title
      texts   = $texts
      notes   = $notes
      section = $section
      videos  = $videos
    }
    Write-Step "SLIDE $i $total"
  }

  $result = [pscustomobject]@{
    slideWidth  = $slideW
    slideHeight = $slideH
    width       = $pxW
    height      = $pxH
    sections    = $sections
    slides      = $slides
  }
  $json = ConvertTo-Json -InputObject $result -Depth 8
  [System.IO.File]::WriteAllText((Join-Path $Out 'export.json'), $json, (New-Object System.Text.UTF8Encoding $false))
  Write-Step 'DONE'
} catch {
  $msg = ($_.Exception.Message -replace '\s+', ' ').Trim()
  Write-Step "ERROR $msg"
  $code = 1
} finally {
  if ($script:zip) { try { $script:zip.Dispose() } catch {} }
  if ($pres) { try { $pres.Close() } catch {} }
  if ($app) {
    try { if ([int]$app.Presentations.Count -eq 0) { $app.Quit() } } catch {}
  }
  foreach ($o in @($pres, $app)) {
    if ($o) { try { [void][System.Runtime.InteropServices.Marshal]::ReleaseComObject($o) } catch {} }
  }
  [GC]::Collect()
  [GC]::WaitForPendingFinalizers()
}
exit $code
