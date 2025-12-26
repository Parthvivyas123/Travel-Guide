import { useEffect, useState } from "react";
import "../styles/MyTrips.css"; 

const STORAGE_KEY = "myTrips";

function MyTrips() {
  const [trips, setTrips] = useState([]);
  const [form, setForm] = useState({
    destination: "",
    startDate: "",
    endDate: "",
    notes: "",
  });

  // load trips from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setTrips(JSON.parse(saved));
    }
  }, []);

  // save trips whenever list changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trips));
  }, [trips]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleAddTrip(e) {
    e.preventDefault();
    if (!form.destination || !form.startDate) return;

    const newTrip = {
      id: Date.now(),
      ...form,
    };

    setTrips((prev) => [newTrip, ...prev]);
    setForm({
      destination: "",
      startDate: "",
      endDate: "",
      notes: "",
    });
  }

  function handleDelete(id) {
    setTrips((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <div className="mytrips-page">
      <div className="mytrips-form-card">
        <h1>My Trips</h1>
        <p>Plan and save your upcoming journeys.</p>

        <form onSubmit={handleAddTrip} className="mytrips-form">
          <label>
            Destination
            <input
              name="destination"
              type="text"
              value={form.destination}
              onChange={handleChange}
              placeholder="e.g. Goa, Ladakh"
              required
            />
          </label>

          <div className="mytrips-row">
            <label>
              Start Date
              <input
                name="startDate"
                type="date"
                value={form.startDate}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              End Date
              <input
                name="endDate"
                type="date"
                value={form.endDate}
                onChange={handleChange}
              />
            </label>
          </div>

          <label>
            Notes
            <textarea
              name="notes"
              rows="3"
              value={form.notes}
              onChange={handleChange}
              placeholder="Packing list, friends, budget notes..."
            />
          </label>

          <button type="submit">Save Trip</button>
        </form>
      </div>

      <div className="mytrips-list">
        <h2>Saved Trips</h2>
        {trips.length === 0 && <p>No trips saved yet. Start planning!</p>}

        {trips.map((trip) => (
          <div key={trip.id} className="mytrips-item">
            <div>
              <h3>{trip.destination}</h3>
              <p>
                {trip.startDate} {trip.endDate && `→ ${trip.endDate}`}
              </p>
              {trip.notes && <p className="mytrips-notes">{trip.notes}</p>}
            </div>
            <button onClick={() => handleDelete(trip.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyTrips;
