import { useState,useEffect } from "react";
import "./css/notes.css"

function Notes() {
  const [form, setForm] = useState(false);
  const [groupName, setGroupName] = useState("");
  const [groups, setGroups] = useState([]);
  const [selectedGroupId, setSelectedGroupId] = useState(null);
  const [studentName, setStudentName] = useState("");
  useEffect(()=>{
    const addToServer = async ()=>{
      const res = await fetch ("http://localhost:8000/notes")
      const data = await res.json()
      setGroups(data)
    }
    addToServer()
  },[])


  // ADD GROUP
  const addGroup = async () => {
      if (!groupName.trim()) return;
    const res = await fetch("http://localhost:8000/notes",{
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(
      
      {
        id: Date.now(),
        name: groupName,
        students: []
      }
    )
      
    })
    const data = await res.json()
    setGroups(prev=>[...prev,data])


  
    setGroupName("");
  };

  // SELECT GROUP
  const selectGroup = (id) => {
    setSelectedGroupId(id);
  };
///////delete groups//////////////////////::::

const del = async(id)=>{
  
  await fetch(`http://localhost:8000/notes/${id}`,{
      method: "DELETE"})
setGroups(groups.filter((item)=>item.id!==id))

  
}
  //;;;;;;;;;;;;;;;;;;;; ADD STUDENT
const addStudent = async () => {
  if (!studentName.trim()) return;

  const group = groups.find(
    (g) => g.id === selectedGroupId
  );

  const updatedGroup = {
    ...group,
    students: [
      ...group.students,
      {
        id: Date.now(),
        name: studentName,
        cc1: "",
        cc2: "",
        efm: ""
      }
    ]
  };

  await fetch(
    `http://localhost:8000/notes/${selectedGroupId}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(updatedGroup)
    }
  );

  setGroups(
    groups.map((g) =>
      g.id === selectedGroupId ? updatedGroup : g
    )
  );

  setStudentName("");
};




  // UPDATE MARKS
  const updateStudent = async (studentId, field, value) => {
  const updatedGroups = groups.map((g) =>
    g.id === selectedGroupId
      ? {
          ...g,
          students: g.students.map((s) =>
            s.id === studentId
              ? { ...s, [field]: value }
              : s
          )
        }
      : g
  );

  setGroups(updatedGroups);

  const updatedGroup = updatedGroups.find(
    (g) => g.id === selectedGroupId
  );

  await fetch(
    `http://localhost:8000/notes/${selectedGroupId}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(updatedGroup)
    }
  );
};
  const selectedGroup = groups.find(
    (g) => g.id === selectedGroupId
  );

  return (
    <div>
      <button onClick={() => setForm(true)}>Add Group</button>

      {/* CREATE GROUP */}
      {form && (
        <div>
          <input
            value={groupName}
            placeholder="Group name"
            onChange={(e) => setGroupName(e.target.value)}
          />

          <button onClick={addGroup}>Add</button>
       
          
     


          {/* GROUP LIST */}
          {groups.map((g) => (
            <div key={g.id}>
              <button onClick={() => selectGroup(g.id)}>
                {g.name}
                   <button onClick={()=>{del(g.id)}}>delete</button>
              </button>
            </div>
          ))}
        </div>
      )}

      {/* TABLE */}
      {selectedGroup && (
        <div>
          <h3>{selectedGroup.name}</h3>

          <input
            value={studentName}
            placeholder="Student name"
            onChange={(e) => setStudentName(e.target.value)}
          />

          <button onClick={addStudent}>Add Student</button>

          <table border="1">
            <thead>
              <tr>
                <th>Name</th>
                <th>CC1</th>
                <th>CC2</th>
                <th>EFM</th>
              </tr>
            </thead>

            <tbody>
              {selectedGroup.students.map((s) => (
                <tr key={s.id}>
                  <td>{s.name}</td>

                  <td>
                    <input
                      type="number"
                      value={s.cc1}
                      onChange={(e) =>
                        updateStudent(s.id, "cc1", e.target.value)
                      }
                    />
                  </td>

                  <td>
                    <input
                      type="number"
                      value={s.cc2}
                      onChange={(e) =>
                        updateStudent(s.id, "cc2", e.target.value)
                      }
                    />
                  </td>

                  <td>
                    <input
                      type="number"
                      value={s.efm}
                      onChange={(e) =>
                        updateStudent(s.id, "efm", e.target.value)
                      }
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Notes;