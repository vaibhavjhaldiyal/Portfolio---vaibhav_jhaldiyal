
const BACKEND_URL = "https://portfolio-vaibhav-jhaldiyalw.onrender.com";

app.get("/health", (req, res) => {
    res.json({
        status: "Backend running",
        database: mongoose.connection.readyState === 1
            ? "Connected"
            : "Disconnected"
    });
});

// Load all comments
async function loadComments() {
    const commentList = document.getElementById("commentList");

    if (!commentList) {
        console.error("Comment list element not found!");
        return;
    }

    commentList.innerHTML = "<li>Loading comments...</li>";

    try {
        const response = await fetch(`${BACKEND_URL}/api/comments`);

        if (!response.ok) {
            throw new Error(`Server returned ${response.status}`);
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
            throw new Error("Invalid comments response");
        }

        commentList.innerHTML = "";

        if (data.length === 0) {
            commentList.innerHTML =
                "<li>No comments yet. Be the first to comment!</li>";
            return;
        }

        data.forEach(comment => {
            const li = document.createElement("li");
            li.classList.add("comment");

            li.textContent = comment.text || "";
            commentList.appendChild(li);
        });

    } catch (error) {
        console.error("Error loading comments:", error);

        commentList.innerHTML =
            "<li>Failed to load comments. Please try again.</li>";
    }
}


// Submit a comment
async function submitComment() {
    const commentInput = document.getElementById("commentText");
    const submitBtn = document.getElementById("submitBtn");

    if (!commentInput || !submitBtn) return;

    const text = commentInput.value.trim();

    if (!text) {
        alert("Please enter a comment!");
        return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Submitting...";

    try {
        const response = await fetch(`${BACKEND_URL}/api/comments`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ text })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Failed to submit comment");
        }

        commentInput.value = "";
        alert("Comment submitted successfully!");

        await loadComments();

    } catch (error) {
        console.error("Comment submission error:", error);
        alert(error.message);

    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Post Feedback";
    }
}


// Initialize
document.addEventListener("DOMContentLoaded", () => {

    const submitBtn = document.getElementById("submitBtn");

    if (submitBtn) {
        submitBtn.addEventListener("click", submitComment);
    }

    loadComments();
});
