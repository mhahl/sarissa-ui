// src/components/LoginPage.jsx
import { createSignal } from "solid-js";
import LoginPageForm from "~/components/LoginPage/LoginPageForm.jsx";

export default function LoginPage() {

    return (
        <div class="h-full bg-base-200 flex items-center justify-center h-screen">
            <div class="w-96">
                <main class="flex-1 overflow-y-auto">
                    <div class="p-8">
                        <div class="card bg-base-100 shadow-2xl">
                            <div class="card-body">

                                <div class="text-center mb-8">
                                    <h2 class="text-3xl font-bold">Secrets Manager</h2>
                                </div>

                                <LoginPageForm />

                                <div class="text-center mt-6 text-sm opacity-70">
                                    <p>Try: <code>alice</code>, <code>bob</code>, or <code>charlie</code></p>
                                    <p>Password: <code>password123</code></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}