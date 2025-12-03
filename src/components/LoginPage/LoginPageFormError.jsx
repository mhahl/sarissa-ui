// src/components/LoginPage.jsx
export default function LoginPageFormError(props) {

    let error = props.error;

    return (
        <p style={{color: "red", "font-size": "0.9rem"}}>{error}</p>
    )
}