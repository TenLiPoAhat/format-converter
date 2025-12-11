#!/bin/sh

set -e

if [ $# -lt 1 ]; then
  echo "Error: Input file path required" >&2
  exit 1
fi

pptx_file="$1"

if [ ! -f "$pptx_file" ]; then
  echo "Error: Input file does not exist: $pptx_file" >&2
  exit 1
fi

output_dir=$(dirname "$pptx_file")
pdf_path="${pptx_file%.pptx}.pdf"

if ! soffice --headless --convert-to pdf --outdir "$output_dir" "$pptx_file" >/dev/null 2>&1; then
  echo "Error: LibreOffice conversion failed" >&2
  exit 1
fi

if [ ! -f "$pdf_path" ]; then
  echo "Error: PDF file was not created" >&2
  exit 1
fi

printf '%s' "$pdf_path"
