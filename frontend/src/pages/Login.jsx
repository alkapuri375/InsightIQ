function Login() {

    return (

        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background: "#050816"
            }}
        >

            <div
                style={{
                    width: "420px",
                    background: "#111827",
                    padding: "40px",
                    borderRadius: "15px"
                }}
            >

                <h1
                    style={{
                        textAlign: "center",
                        marginBottom: "30px"
                    }}
                >
                    Login
                </h1>

                <input
                    placeholder="Email"
                    style={inputStyle}
                />

                <input
                    type="password"
                    placeholder="Password"
                    style={inputStyle}
                />

                <button
                    style={buttonStyle}
                >
                    Login
                </button>

            </div>

        </div>

    )

}

const inputStyle = {

    width: "100%",
    padding: "15px",
    marginBottom: "20px",
    borderRadius: "10px",
    border: "none",
    fontSize: "16px"

}

const buttonStyle = {

    width: "100%",
    padding: "15px",
    background: "#00d4ff",
    border: "none",
    borderRadius: "10px",
    fontSize: "18px",
    cursor: "pointer"

}

export default Login