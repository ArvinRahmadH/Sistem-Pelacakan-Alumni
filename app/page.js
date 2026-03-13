"use client";

import { useState } from "react";
import { db } from "../lib/firebase";
import { collection, addDoc } from "firebase/firestore";

export default function Home() {

  const [nama, setNama] = useState("");
  const [prodi, setProdi] = useState("");
  const [tahun, setTahun] = useState("");
  const [kota, setKota] = useState("");
  const [status, setStatus] = useState("");
  const [sumber, setSumber] = useState("");

  const tambahAlumni = async () => {

    await addDoc(collection(db, "alumni"), {
      nama,
      prodi,
      tahun,
      kota,
      status,
      sumber
    });

    alert("Data alumni berhasil ditambahkan");

    setNama("");
    setProdi("");
    setTahun("");
    setKota("");
    setStatus("");
    setSumber("");
  };

  return (

    <div style={styles.container}>

      <h1 style={styles.title}>Sistem Pelacakan Alumni</h1>

      <div style={styles.form}>

        <input
          style={styles.input}
          placeholder="Nama Alumni"
          value={nama}
          onChange={(e)=>setNama(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Prodi"
          value={prodi}
          onChange={(e)=>setProdi(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Tahun Lulus"
          value={tahun}
          onChange={(e)=>setTahun(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Kota"
          value={kota}
          onChange={(e)=>setKota(e.target.value)}
        />

        <select
          style={styles.input}
          value={status}
          onChange={(e)=>setStatus(e.target.value)}
        >
          <option value="">Pilih Status</option>
          <option value="Bekerja">Bekerja</option>
          <option value="Belum Bekerja">Belum Bekerja</option>
        </select>

        <select
          style={styles.input}
          value={sumber}
          onChange={(e)=>setSumber(e.target.value)}
        >
          <option value="">Pilih Sumber</option>
          <option value="LinkedIn">LinkedIn</option>
          <option value="Google Scholar">Google Scholar</option>
          <option value="ResearchGate">ResearchGate</option>
          <option value="Informasi Alumni">Informasi Alumni</option>
        </select>

        <button style={styles.button} onClick={tambahAlumni}>
          Tambah Alumni
        </button>

      </div>

    </div>
  );
}

const styles = {

  container:{
    display:"flex",
    flexDirection:"column",
    alignItems:"center",
    marginTop:"50px",
    fontFamily:"Arial"
  },

  title:{
    marginBottom:"30px"
  },

  form:{
    width:"300px",
    display:"flex",
    flexDirection:"column",
    gap:"10px"
  },

  input:{
    padding:"10px",
    border:"1px solid #ccc",
    borderRadius:"5px"
  },

  button:{
    padding:"10px",
    background:"#0070f3",
    color:"white",
    border:"none",
    borderRadius:"5px",
    cursor:"pointer"
  }

};