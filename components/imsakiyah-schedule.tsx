"use client"

import { useState, useEffect } from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

interface Province {
    name: string
}

interface City {
    name: string
}

interface ImsakiyahData {
    tanggal: number
    imsak: string
    subuh: string
    terbit: string
    dhuha: string
    dzuhur: string
    ashar: string
    maghrib: string
    isya: string
}

export function ImsakiyahSchedule() {
    const [provinces, setProvinces] = useState<Province[]>([])
    const [cities, setCities] = useState<City[]>([])
    const [selectedProvince, setSelectedProvince] = useState("D.K.I Jakarta")
    const [selectedCity, setSelectedCity] = useState("Kota Jakarta")
    const [imsakiyahData, setImsakiyahData] = useState<ImsakiyahData[]>([])

    useEffect(() => {
        fetchProvinces()
    }, [])

    useEffect(() => {
        if (selectedProvince) {
            fetchCities(selectedProvince)
        }
    }, [selectedProvince])

    useEffect(() => {
        if (selectedProvince && selectedCity) {
            fetchImsakiyahData(selectedProvince, selectedCity)
        }
    }, [selectedProvince, selectedCity])

    const fetchProvinces = async () => {
        try {
            const response = await fetch("https://equran.id/api/v2/imsakiyah/provinsi")
            const data = await response.json()
            setProvinces(data.data.map((name: string) => ({ name })))
        } catch (error) {
            console.error("Error fetching provinces:", error)
        }
    }

    const fetchCities = async (province: string) => {
        try {
            const response = await fetch("https://equran.id/api/v2/imsakiyah/kabkota", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ provinsi: province }),
            })
            const data = await response.json()
            setCities(data.data.map((name: string) => ({ name })))
        } catch (error) {
            console.error("Error fetching cities:", error)
        }
    }

    const fetchImsakiyahData = async (province: string, city: string) => {
        try {
            const response = await fetch("https://equran.id/api/v2/imsakiyah", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ provinsi: province, kabkota: city }),
            })
            const data = await response.json()
            setImsakiyahData(data.data[0].imsakiyah)
        } catch (error) {
            console.error("Error fetching imsakiyah data:", error)
        }
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h2 className="text-2xl font-bold text-center mb-2">
                Jadwal Imsakiyah 2025 (1446 Hijriah)
            </h2>
            <h3 className="text-md text-center mb-6">{selectedCity}, {selectedProvince}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <Select value={selectedProvince} onValueChange={setSelectedProvince}>
                    <SelectTrigger>
                        <SelectValue placeholder="Pilih Provinsi" />
                    </SelectTrigger>
                    <SelectContent>
                        {provinces.map((province) => (
                            <SelectItem key={province.name} value={province.name}>
                                {province.name}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                <Select value={selectedCity} onValueChange={setSelectedCity}>
                    <SelectTrigger>
                        <SelectValue placeholder="Pilih Kota/Kabupaten" />
                    </SelectTrigger>
                    <SelectContent>
                        {cities.map((city) => (
                            <SelectItem key={city.name} value={city.name}>
                                {city.name}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Tanggal</TableHead>
                        <TableHead>Imsak</TableHead>
                        <TableHead>Subuh</TableHead>
                        <TableHead>Terbit</TableHead>
                        <TableHead>Dhuha</TableHead>
                        <TableHead>Dzuhur</TableHead>
                        <TableHead>Ashar</TableHead>
                        <TableHead>Maghrib</TableHead>
                        <TableHead>Isya</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {imsakiyahData.map((day) => (
                        <TableRow key={day.tanggal}>
                            <TableCell>{day.tanggal} Ramadhan</TableCell>
                            <TableCell>{day.imsak}</TableCell>
                            <TableCell>{day.subuh}</TableCell>
                            <TableCell>{day.terbit}</TableCell>
                            <TableCell>{day.dhuha}</TableCell>
                            <TableCell>{day.dzuhur}</TableCell>
                            <TableCell>{day.ashar}</TableCell>
                            <TableCell>{day.maghrib}</TableCell>
                            <TableCell>{day.isya}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}

