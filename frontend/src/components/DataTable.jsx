function DataTable() {

    const sampleData = [
        {
            Name: "Rahul",
            Age: 24,
            Salary: 50000
        },
        {
            Name: "Anjali",
            Age: 27,
            Salary: 65000
        },
        {
            Name: "Rohit",
            Age: 30,
            Salary: 72000
        }
    ];

    return (

        <div
            style={{
                marginTop: "40px",
                background: "#111827",
                padding: "25px",
                borderRadius: "12px"
            }}
        >

            <h2>Dataset Preview</h2>

            <table
                style={{
                    width: "100%",
                    marginTop: "20px",
                    borderCollapse: "collapse"
                }}
            >

                <thead>

                    <tr>

                        <th style={cell}>Name</th>

                        <th style={cell}>Age</th>

                        <th style={cell}>Salary</th>

                    </tr>

                </thead>

                <tbody>

                    {sampleData.map((row, index) => (

                        <tr key={index}>

                            <td style={cell}>{row.Name}</td>

                            <td style={cell}>{row.Age}</td>

                            <td style={cell}>₹ {row.Salary}</td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    )

}

const cell = {

    border: "1px solid #333",
    padding: "12px",
    textAlign: "center"

}

export default DataTable;