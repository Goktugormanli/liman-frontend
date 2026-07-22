import { useEffect, useState } from 'react';
import { assignmentsApi } from '../services/api';
import AssignmentForm from '../components/AssignmentForm';

function AssignmentsPage() {
    const [assignments, setAssignments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const loadAssignments = async () => {
        try {
            setLoading(true);
            const response = await assignmentsApi.getAll();
            setAssignments(response.data);
            setError('');
        } catch (err) {
            console.error("Hata:", err);
            setError('Atamalar getirilemedi. Backend çalışıyor mu?');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadAssignments();
    }, []);

    const handleCreate = async (newAssignment) => {
        try {
            await assignmentsApi.create(newAssignment);
            loadAssignments();
        } catch (err) {
            alert('Atama eklenirken bir hata oluştu. Personel ve Gemi ID değerlerinin doğru olduğundan emin ol.');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Bu atama kaydını silmek istediğine emin misin?')) return;
        try {
            await assignmentsApi.delete(id);
            loadAssignments();
        } catch (err) {
            alert('Atama silinirken bir hata oluştu.');
        }
    };

    const tdStyle = { padding: '1rem', borderBottom: '1px solid #eee', color: '#444' };
    const thStyle = { padding: '1rem', textAlign: 'left', fontWeight: '600', color: '#fff', background: '#2C5F2D' };

    // Gelen tarihi daha okunaklı formata çeviren yardımcı fonksiyon (İsteğe bağlı)
    const formatDate = (dateString) => {
        if (!dateString) return '-';
        const date = new Date(dateString);
        return date.toLocaleDateString('tr-TR');
    };

    return (
        <div>
            <h1 style={{ color: '#2C5F2D', marginBottom: '1.25rem' }}>🧭 Görev Atama Yönetimi</h1>

            {error && (
                <div style={{ background: '#FF7E67', color: '#fff', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
                    {error}
                </div>
            )}

            <AssignmentForm onSubmit={handleCreate} />

            <div style={{ borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 14px rgba(0,0,0,0.06)', background: '#fff' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr>
                            <th style={thStyle}>Personel ID</th>
                            <th style={thStyle}>Gemi ID</th>
                            <th style={thStyle}>Atama Tarihi</th>
                            <th style={{ ...thStyle, textAlign: 'center' }}>İşlem</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan="4" style={{ padding: '2rem', textAlign: 'center', fontWeight: 'bold' }}>
                                    Atamalar Yükleniyor... ⏳
                                </td>
                            </tr>
                        ) : assignments.length === 0 ? (
                            <tr>
                                <td colSpan="4" style={{ padding: '2rem', textAlign: 'center', color: '#888' }}>
                                    Veritabanında henüz atama kaydı bulunmuyor.
                                </td>
                            </tr>
                        ) : (
                            assignments.map((assignment) => (
                                <tr key={assignment.assignmentId} style={{ transition: 'background 0.2s' }}
                                    onMouseEnter={e => e.currentTarget.style.background = '#f9fbf7'}
                                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                                >
                                    <td style={{ ...tdStyle, fontWeight: '600', color: '#2C5F2D' }}>{assignment.crewId}</td>
                                    <td style={{ ...tdStyle, fontWeight: '600', color: '#555' }}>{assignment.shipId}</td>
                                    <td style={tdStyle}>{formatDate(assignment.assignmentDate)}</td>
                                    <td style={{ ...tdStyle, textAlign: 'center' }}>
                                        <button onClick={() => handleDelete(assignment.assignmentId)} style={{
                                            background: '#FF7E67',
                                            color: '#fff',
                                            border: 'none',
                                            padding: '0.4rem 0.8rem',
                                            borderRadius: '8px',
                                            cursor: 'pointer',
                                            fontWeight: '600'
                                        }}>
                                            Sil
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default AssignmentsPage;