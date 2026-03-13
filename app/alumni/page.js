"use client";

import { useEffect, useState } from "react";
import { db } from "../../lib/firebase";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";

export default function Alumni() {

  const [data,setData] = useState([]);
  const [selectedAlumni,setSelectedAlumni] = useState(null);

  const getData = async () => {

    const querySnapshot = await getDocs(collection(db,"alumni"));

    const hasil = [];

    querySnapshot.forEach((doc)=>{
      hasil.push({id:doc.id,...doc.data()});
    });

    setData(hasil);
  };

  const hapusAlumni = async(id)=>{

    if(confirm("Yakin hapus data?")){

      await deleteDoc(doc(db,"alumni",id));

      alert("Data dihapus");

      getData();

    }

  };

  const lacakAlumni = (item)=>{
    setSelectedAlumni(item);
  };

  const tutupModal = ()=>{
    setSelectedAlumni(null);
  };

  useEffect(()=>{
    getData();
  },[]);

  return (

    <div style={styles.container}>

      <h1 style={styles.title}>Daftar Alumni</h1>

      <table style={styles.table}>

        <thead style={styles.thead}>
          <tr>
            <th>Nama</th>
            <th>Prodi</th>
            <th>Tahun</th>
            <th>Kota</th>
            <th>Aksi</th>
          </tr>
        </thead>

        <tbody>

          {data.map((item)=>(

            <tr key={item.id} style={styles.row}>

              <td>{item.nama}</td>
              <td>{item.prodi}</td>
              <td>{item.tahun}</td>
              <td>{item.kota}</td>

              <td>

                <button
                  style={styles.lacakBtn}
                  onClick={()=>lacakAlumni(item)}
                >
                  Lacak
                </button>

                <button
                  style={styles.hapusBtn}
                  onClick={()=>hapusAlumni(item.id)}
                >
                  Hapus
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>


      {selectedAlumni && (

        <div style={styles.modalOverlay}>

          <div style={styles.modal}>

            <h2>Detail Alumni</h2>

            <p><b>Nama :</b> {selectedAlumni.nama}</p>
            <p><b>Prodi :</b> {selectedAlumni.prodi}</p>
            <p><b>Tahun :</b> {selectedAlumni.tahun}</p>
            <p><b>Kota :</b> {selectedAlumni.kota}</p>
            <p><b>Status :</b> {selectedAlumni.status}</p>
            <p><b>Sumber :</b> {selectedAlumni.sumber}</p>

            <button
              style={styles.closeBtn}
              onClick={tutupModal}
            >
              Tutup
            </button>

          </div>

        </div>

      )}

    </div>

  );
}


const styles = {

  container:{
    padding:"40px",
    fontFamily:"Arial"
  },

  title:{
    marginBottom:"20px"
  },

  table:{
    width:"100%",
    borderCollapse:"collapse"
  },

  thead:{
    background:"#f4f4f4"
  },

  row:{
    borderBottom:"1px solid #ddd"
  },

  lacakBtn:{
    padding:"6px 12px",
    marginRight:"5px",
    background:"#28a745",
    color:"white",
    border:"none",
    borderRadius:"4px",
    cursor:"pointer"
  },

  hapusBtn:{
    padding:"6px 12px",
    background:"#dc3545",
    color:"white",
    border:"none",
    borderRadius:"4px",
    cursor:"pointer"
  },

  modalOverlay:{
    position:"fixed",
    top:0,
    left:0,
    width:"100%",
    height:"100%",
    background:"rgba(0,0,0,0.4)",
    display:"flex",
    justifyContent:"center",
    alignItems:"center"
  },

  modal:{
    background:"white",
    padding:"30px",
    borderRadius:"8px",
    width:"320px",
    boxShadow:"0 5px 15px rgba(0,0,0,0.3)"
  },

  closeBtn:{
    marginTop:"15px",
    padding:"8px 15px",
    background:"#0070f3",
    color:"white",
    border:"none",
    borderRadius:"4px",
    cursor:"pointer"
  }

};