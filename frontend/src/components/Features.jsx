function Features() {

    const data = [
        {
            title: "Upload CSV",
            desc: "Upload CSV or Excel files in one click."
        },
        {
            title: "AI Analysis",
            desc: "Ask questions from your dataset using AI."
        },
        {
            title: "Interactive Charts",
            desc: "Generate Bar, Line and Pie Charts instantly."
        },
        {
            title: "Export Reports",
            desc: "Download PDF reports with one click."
        }
    ];

    return (

        <section
            style={{
                padding: "80px",
                background: "#08101d"
            }}
        >

            <h1
                style={{
                    textAlign: "center",
                    fontSize: "45px",
                    marginBottom: "60px"
                }}
            >
                Features
            </h1>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2,1fr)",
                    gap: "30px"
                }}
            >

                {data.map((item, index) => (

                    <div
                        key={index}
                        style={{
                            background: "#111827",
                            padding: "30px",
                            borderRadius: "15px",
                            border: "1px solid #00d4ff",
                            boxShadow: "0 0 20px rgba(0,212,255,.15)"
                        }}
                    >

                        <h2
                            style={{
                                color: "#00d4ff",
                                marginBottom: "15px"
                            }}
                        >
                            {item.title}
                        </h2>

                        <p
                            style={{
                                color: "#d0d0d0",
                                lineHeight: "28px"
                            }}
                        >
                            {item.desc}
                        </p>

                    </div>

                ))}

            </div>

        </section>

    );

}

export default Features;