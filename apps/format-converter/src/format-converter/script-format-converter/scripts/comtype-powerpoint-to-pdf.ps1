param(
    [Parameter(Mandatory=$true)]
    [string]$InputFile
)

if (-not (Test-Path $InputFile)) {
    Write-Error "Error: Input file does not exist: $InputFile"
    exit 1
}

$pptxFile = $InputFile
$pdfPath = $pptxFile -replace '\.pptx$', '.pdf'

$ppt = New-Object -ComObject PowerPoint.Application
$ppt.Visible = $false

try {
    $presentation = $ppt.Presentations.Open($pptxFile, $false)
    $presentation.SaveAs($pdfPath, 32)
    $presentation.Close()
}
finally {
    $ppt.Quit()
    [System.Runtime.Interopservices.Marshal]::ReleaseComObject($ppt) | Out-Null
}

if (-not (Test-Path $pdfPath)) {
    Write-Error "Error: PowerPoint conversion failed"
    exit 1
}

Write-Output -NoNewline $pdfPath
