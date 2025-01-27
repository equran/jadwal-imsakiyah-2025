# API Documentation

## Daftar Provinsi

**GET**  
`/api/v2/imsakiyah/provinsi`

### Contoh Request
```http
GET /api/v2/imsakiyah/provinsi HTTP/1.1
Host: equran.id
Accept: */*
```

### Contoh Response

```json
{
  "code": 200,
  "message": "Data retrieved successfully",
  "data": [
    "Aceh",
    "Sumatera Utara",
    "Sumatera Barat",
    "Riau",
    "Kepulauan Riau",
    [....]
  ]
}
```

## Daftar Kota/Kabupaten

**POST**  
`/api/v2/imsakiyah/kabkota`

### Contoh Request
```http
POST /api/v2/imsakiyah/kabkota HTTP/1.1
Host: equran.id
Accept: */*
Content-Type: application/json

{
    "provinsi": "Aceh"
}
```

### Contoh Response

```json
{
  "code": 200,
  "message": "Data retrieved successfully",
  "data": [
    "Kab. Aceh Barat",
    "Kab. Aceh Barat Daya",
    "Kab. Aceh Besar",
    "Kab. Aceh Jaya",
    "Kab. Aceh Selatan",
    "Kab. Aceh Singkil",
    [...]
  ]
}
```

## Jadwal Imsakiyah

**POST**  
`/api/v2/imsakiyah`

### Contoh Request
```http
POST /api/v2/imsakiyah HTTP/1.1
Host: equran.id
Accept: */*
Content-Type: application/json

{
    "provinsi": "Aceh",
    "kabkota": "Kab. Aceh Barat"
}
```

### Contoh Response

```json
{
  "code": 200,
  "message": "Data retrieved successfully",
  "data": [
    {
      "provinsi": "Aceh",
      "kabkota": "Kab. Aceh Barat",
      "hijriah": "1446",
      "masehi": "2025",
      "imsakiyah": [
        {
          "tanggal": 1,
          "imsak": "05:22",
          "subuh": "05:32",
          "terbit": "06:44",
          "dhuha": "07:11",
          "dzuhur": "12:51",
          "ashar": "16:07",
          "maghrib": "18:52",
          "isya": "20:01"
        },
        [...],
        {
          "tanggal": 30,
          "imsak": "05:11",
          "subuh": "05:21",
          "terbit": "06:32",
          "dhuha": "06:59",
          "dzuhur": "12:43",
          "ashar": "15:44",
          "maghrib": "18:48",
          "isya": "19:56"
        }
      ]
    }
  ]
}
```