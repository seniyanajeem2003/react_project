import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addMedicine, updateMedicine } from "../store/medicineSlice";

function MedicineForm({ editMed, setEditMed }) {
  const [name, setName] = useState("");
  const [stock, setStock] = useState("");
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  useEffect(() => {
    if (editMed) {
      setName(editMed.name);
      setStock(editMed.stock);
    }
  }, [editMed]);

  const handleSubmit = () => {
    if (!name || !stock) return alert("Please fill all fields");
    if (editMed) {
      dispatch(updateMedicine({ ...editMed, name, stock, email: user.email }));
      setEditMed(null);
    } else {
      dispatch(addMedicine({ email: user.email, name, stock }));
    }
    setName("");
    setStock("");
  };

  return (
    <div className="card p-3 shadow-sm">
      <h5 className="mb-3">{editMed ? "Edit Medicine" : "Add Medicine"}</h5>
      <div className="row g-2">
        <div className="col-md-5">
          <input
            className="form-control"
            placeholder="Medicine Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="col-md-5">
          <input
            className="form-control"
            placeholder="Stock"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
          />
        </div>
        <div className="col-md-2">
          <button className="btn btn-success w-100" onClick={handleSubmit}>
            {editMed ? "Update" : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default MedicineForm;
