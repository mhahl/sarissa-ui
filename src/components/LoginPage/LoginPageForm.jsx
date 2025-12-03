// src/components/LoginPage.jsx
import {createSignal, Show} from "solid-js";
import LoginPageFormError from "~/components/LoginPage/LoginPageFormError.jsx";

export default function LoginPageForm() {

    const [username, setUsername] = createSignal("");
    const [password, setPassword] = createSignal("");
    const [loading, setLoading] = createSignal(false);
    const [error, setError] = createSignal("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        // login username, password

        const result = true;
        alert("Logged in");

        //if (!result.success) {
        //    setError(result.error || "Login failed");
        //}

        setLoading(false);
    };

    return (
        <>
            <Show when={error() !== ""}>
                <LoginPageFormError error={error()} />
            </Show>
            <form onSubmit={handleSubmit}>
                <div class="form-control mb-4">
                    <label class="label"><span class="label-text">Username</span></label>
                    <input
                        value={username()}
                        onInput={(e) => setUsername(e.currentTarget.value)}
                        name="username"
                        type="text"
                        disabled={loading()}
                        class="input input-bordered"
                        required
                    />
                </div>

                <div class="form-control mb-6">
                    <label class="label"><span class="label-text">Password</span></label>
                    <input
                        name="password"
                        type="password"
                        onInput={(e) => setPassword(e.currentTarget.value)}
                        disabled={loading()}
                        class="input input-bordered"
                        required/>
                </div>

                <button type="submit" disabled={loading()} class="btn btn-neutral w-full">
                    {loading() ? "Logging in..." : "Login"}
                </button>
            </form>
        </>

    )
}