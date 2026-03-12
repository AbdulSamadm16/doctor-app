import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const DoctorDashboard = () => {
    const [doctors,setDoctors] = useState([])
    const [selectedDoctorId,setSelectedDoctorId] = useState("")
    const [editDoctor, setEditDoctor] = useState({
  name: "",
  specialization: ""
})
   const [appointments, setAppointments] = useState([])

    const getDoctor = async ()=>{
        const res = await fetch('http://localhost:5000/doctors')
        const data = await res.json()
        setDoctors(data)
        
    }
  const getAppointments = async () => {
  const res = await fetch('http://localhost:5000/appointments')
  const data = await res.json()
  setAppointments(data)
}
    useEffect(()=>{
        getDoctor()
        getAppointments()
    },[])

    const selectedDoctor = doctors.find((d)=> d._id===selectedDoctorId)
    const filteredAppointment = appointments.filter((a)=>a.doctorId === selectedDoctor?.doctorId)

    useEffect(()=>{
  if(selectedDoctor){
    setEditDoctor({
      name:selectedDoctor.name,
      specialization:selectedDoctor.specialization
    })
  }
    },[selectedDoctor])

    const handleUpdate = async ()=>{
      const res = await fetch(`http://localhost:5000/doctors/${selectedDoctorId}`,{
        method:"PUT",
        headers:{
          "Content-Type" : "application/json"
        },
        body:JSON.stringify(editDoctor)
      })
      const data = await res.json()
      console.log((data));
      alert("Doctor updated successfully")
      getDoctor()
      
    }

const handleDelete = async (id) => {
  const res = await fetch(`http://localhost:5000/appointments/${id}`, {
    method: "DELETE"
  });

  const data = await res.json();
  console.log(data);
  alert("Appointment cancelled successfully")

  getAppointments();
};



  return (
    <div className="container mt-4">
        <h2 className="mb-3">Doctor Dashboard</h2>
        

        <select className="form-select mb-3" value={selectedDoctorId} onChange={(e)=>setSelectedDoctorId(e.target.value)}>
          <option value="">select Doctor</option>
        
     {
        doctors.map((d)=>(
                
               <option value={d._id} key={d._id}>
                {d.doctorId} - {d.name} ({d.specialization})
                </option>
         
        ))}
       </select>
               {
  selectedDoctor&&(
  <div className="card p-3 mt-3">
    <hr className="my-4" />
     <h4 className="mb-2">Doctor Details</h4>
     <hr className="my-4" />  
    <p className="mb-1"><strong>Doctor ID: </strong>{selectedDoctor.doctorId}</p>
    <p className="mb-1"><strong>Name: </strong>{selectedDoctor.name}</p>
    <p className="mb-3"><strong>Specialization: </strong>{selectedDoctor.specialization}</p>
    <input className="form-control mb-2" type="text" value={editDoctor.name} onChange={(e)=>setEditDoctor({...editDoctor ,name:e.target.value})} />
    <input className="form-control mb-2" type="text" value={editDoctor.specialization} onChange={(e)=>setEditDoctor({...editDoctor ,specialization:e.target.value})} />
    <button className="btn btn-outline-success mb-3" onClick={handleUpdate}>
      UPDATE
    </button>
    <hr className="my-4" />
            <h3 className="mb-2">Appointments for DR.{selectedDoctor?.name}</h3>
            <hr className="my-4" /> 
{filteredAppointment.length === 0 ? (
  <p>No Appointments For {selectedDoctor.name}</p>
) : (
  filteredAppointment.map((f) => (
       <div key={f._id} className="card p-3 mb-3 shadow-sm">

      <p className="mb-1">
        <strong>Patient:</strong> {f.name}
      </p>

      <p className="mb-1">
        <strong>Date:</strong> {new Date(f.date).toLocaleDateString()}
      </p>

      <p className="mb-2">
        <strong>Time:</strong> {f.time}
      </p>

      <button
        className="btn btn-sm btn-outline-danger"
        onClick={() => handleDelete(f._id)}
      >
        Cancel Appointment
      </button >

</div>

  ))
)}
  </div>
  
            
          )
        }
    </div>
  )
}

export default DoctorDashboard
