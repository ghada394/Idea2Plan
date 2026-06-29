async function generatePlan() {

    const idea = document.getElementById("ideaInput").value;
    const output = document.getElementById("output");

    output.innerText = "Thinking... 🤖";

    try {
        const res = await fetch("/generate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ idea })
        });

        const data = await res.json();

        console.log(data); // للتصحيح

        if (!data.success) {
            output.innerText = data.message;
            return;
        }

        output.innerText = data.plan.result;

    } catch (error) {
        console.error(error);
        output.innerText = "Error connecting to server";
    }
}