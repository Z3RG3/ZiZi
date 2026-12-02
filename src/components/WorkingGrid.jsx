const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function WorkingGrid({ cols, rowsPerDay = 1, gridState, tasks, onSquareClick }) {
  const getTaskColor = (taskId) => {
    const task = tasks.find((t) => t.id === taskId);
    return task ? task.color : '#f8fafc';
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '5px',
        padding: '20px',
        background: '#f1e3b1',
        borderRadius: '12px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
        width: 'fit-content',
      }}
    >
      {WEEKDAYS.map((day, dayIndex) =>
        Array.from({ length: rowsPerDay }, (_, subRow) => {
          const globalRow = dayIndex * rowsPerDay + subRow;

          return (
            <div
              key={`${day}-${subRow}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
              }}
            >
              {/* Show weekday label on the first row of each day, keep spacer on wrapped rows */}
              <span
                style={{
                  width: '30px',
                  fontSize: '12px',
                  fontWeight: '700',
                  color: '#475569',
                  textAlign: 'right',
                  userSelect: 'none',
                }}
              >
                {subRow === 0 ? day : ''}
              </span>

              <div style={{ display: 'flex', gap: '5px' }}>
                {Array.from({ length: cols }, (_, colIndex) => {
                  const index = globalRow * cols + colIndex;
                  const assignedTaskId = gridState[index];
                  const backgroundColor = assignedTaskId
                    ? getTaskColor(assignedTaskId)
                    : '#f8fafc';

                  return (
                    <button
                      key={index}
                      onClick={() => onSquareClick(index)}
                      title={`${day} — Block ${subRow * cols + colIndex + 1}`}
                      style={{
                        width: '22px',
                        height: '22px',
                        backgroundColor,
                        border: assignedTaskId ? 'none' : '1px dashed #cbd5e1',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        transition: 'transform 0.1s ease, background-color 0.1s ease',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.1)')}
                      onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                    />
                  );
                })}
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}