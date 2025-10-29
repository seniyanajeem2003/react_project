import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { loadMedicines, deleteMedicine } from "../store/medicineSlice";
import { removeUser } from "../store/authSlice";
import { useNavigate } from "react-router-dom";   
import MedicineForm from "./MedicineForm";

function MedicineList() {
  const dispatch = useDispatch();
  const navigate = useNavigate();  
  const user = useSelector((state) => state.auth.user);
  const medicines = useSelector((state) => state.medicine.list);
  const [editMed, setEditMed] = useState(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const itemsPerPage = 3;

  useEffect(() => {
    if (user) dispatch(loadMedicines(user.email));
    else navigate("/login");  
  }, [dispatch, user, navigate]);

  const handleLogout = () => {
    dispatch(removeUser());
    navigate("/login"); 
  };

  const filtered = medicines.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase())
  );
  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginated = filtered.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center">
        <h3>Welcome, {user?.user_name}</h3>
        <button className="btn btn-danger" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="my-3">
        <input
          type="text"
          className="form-control"
          placeholder="Search medicine..."
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <MedicineForm editMed={editMed} setEditMed={setEditMed} />

      <table className="table table-bordered mt-4 text-center">
        <thead className="table-primary">
          <tr>
            <th>Name</th>
            <th>Stock</th>
            <th>Added Time</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {paginated.map((m) => (
            <tr key={m.id}>
              <td>{m.name}</td>
              <td>{m.stock}</td>
              <td>{m.createdAt}</td>
              <td>
                <button className="btn btn-warning btn-sm mx-2" onClick={() => setEditMed(m)}>
                  Edit
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => dispatch(deleteMedicine({ id: m.id, email: user.email }))}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="d-flex justify-content-center gap-2 mt-3">
        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            className={`btn ${i + 1 === page ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => setPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

export default MedicineList;
