    import React, { useState } from 'react';

    export default function RoomDetailPage() {
    const [form, setForm] = useState({
        checkIn: '',
        checkOut: '',
        adults: 1,
        kids: 0,
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({
        ...prev,
        [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Buscando disponibilidad...');
    };

    return (
        <div className="w3-container">
        <h2>Room Detail Page</h2>
        <div style={{
            display: 'flex',
            minHeight: '80vh',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '2rem',
            padding: '2rem'
        }}>
            <form
            onSubmit={handleSubmit}
            style={{
                background: '#fff',
                padding: '2rem',
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                minWidth: '320px'
            }}
            >
            <h2>Reserva tu habitación</h2>
            <div style={{ marginBottom: '1rem' }}>
                <label>Valor por noche:</label>
                <div style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>$120 USD</div>
            </div>
            <div style={{ marginBottom: '1rem' }}>
                <label htmlFor="checkIn">Check-in:</label>
                <input
                type="date"
                id="checkIn"
                name="checkIn"
                value={form.checkIn}
                onChange={handleChange}
                required
                style={{ width: '100%' }}
                />
            </div>
            <div style={{ marginBottom: '1rem' }}>
                <label htmlFor="checkOut">Check-out:</label>
                <input
                type="date"
                id="checkOut"
                name="checkOut"
                value={form.checkOut}
                onChange={handleChange}
                required
                style={{ width: '100%' }}
                />
            </div>
            <div style={{ marginBottom: '1rem' }}>
                <label htmlFor="adults">Adultos:</label>
                <input
                type="number"
                id="adults"
                name="adults"
                min="1"
                max="10"
                value={form.adults}
                onChange={handleChange}
                required
                style={{ width: '100%' }}
                />
            </div>
            <div style={{ marginBottom: '1rem' }}>
                <label htmlFor="kids">Niños:</label>
                <input
                type="number"
                id="kids"
                name="kids"
                min="0"
                max="10"
                value={form.kids}
                onChange={handleChange}
                required
                style={{ width: '100%' }}
                />
            </div>
            <button
                type="submit"
                style={{
                width: '100%',
                padding: '0.75rem',
                background: '#0078D4',
                color: '#fff',
                border: 'none',
                borderRadius: '4px',
                fontWeight: 'bold',
                cursor: 'pointer'
                }}
            >
                Buscar disponibilidad
            </button>
            </form>
            <div>
            <img
                src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80"
                alt="Habitación de hotel"
                style={{
                width: '400px',
                height: 'auto',
                borderRadius: '12px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                }}
            />
            </div>
        </div>
        </div>
    );
    }
