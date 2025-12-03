import { onMount } from "solid-js"

import LogoutPage from "~/components/LogoutPage/LogoutPage.jsx";

export default function Logout() {

    onMount(() => {
        localStorage.removeItem("jwt");
        localStorage.removeItem("username");
    })

    return (
        <LogoutPage />
    );
}
