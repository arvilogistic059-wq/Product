// window.addEventListener("DOMContentLoaded", () => {});

window.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        onFinish();
    }
});
let loading = false;
async function onFinish() {
    if (loading) return;
    loading = true;
    const input = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const btn = document.getElementById("btn");

    if (input && password) {
        btn.textContent = "Kuting....";
    }

    try {
        const res = await fetch("https://dummyjson.com/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                username: input,
                password: password,
            }),
        });

        if (res.ok && res.status === 200) {
            const data = await res.json();

            localStorage.setItem("accessToken", data.accessToken);
            localStorage.setItem("refreshToken", data.refreshToken);
            localStorage.setItem("image", data.image);
            window.location.href = "main.html";
        } else {
            alert("Login yoki password xato!!!!");
            input = "";
            password = "";
            loading = false;
            btn.textContent = "Kirish";
        }
    } catch (e) {
        console.log(e);
        alert("nimadir xato ketti");
    }
}

window.addEventListener("DOMContentLoaded", () => {
    const access = localStorage.getItem("accessToken");
    if (access) {
        window.location.href = "main.html";
    }
});


