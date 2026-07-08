# Google Sheets setup

Create one Google Sheet with two tabs.

## Downloads tab

Columns:

```csv
name,version,size,type,description,url
Auralis OS 1.52 Absolute+,1.52,3.8 GB,ISO,Main PC image,https://example.com/auralis.iso
Auralis Recovery Tools,0.1,20 MB,Toolkit,Repair scripts,https://example.com/recovery.zip
```

## Blog tab

Columns:

```csv
title,tag,date,content
Auralis OS website is online,Devlog,2026-07-08,The first Auralis OS website is ready.
```

Then go to File > Share > Publish to web > choose the tab > CSV.
Paste the CSV URL into `script.js`.
