const activeNotifs = [];

window.addEventListener("DOMContentLoaded", () => {
    const sound = document.getElementById("notifSound");
    if (sound) sound.volume = 0.2; // 20% volume
});

window.addEventListener("message", function(event) {
	if (event.data.action === "notify") {
		const { title, message, color, icon, duration } = event.data;
		const id = `${title}-${message}`.toLowerCase();

		const existing = activeNotifs.find(n => n.id === id);
		if (existing) {
			existing.count++;
			existing.countElem.innerText = existing.count;
			existing.countElem.style.display = "flex";

			const prog =  existing.element.querySelector(".progress");
			prog.style.animation = "none";
			prog.offsetHeight;
			prog.style.animation = `shrink ${duration || 3000}ms linear forwards`;

			const sound = document.getElementById("notifSound");
			sound.currentTime = 0;
			sound.play();

			return;
		}

		const container = document.getElementById("notifications");
		const notif = document.createElement("div");
		notif.classList.add("notification");

		const countBadge = document.createElement("div");
		countBadge.classList.add("notif-badge");
		countBadge.innerText = "";
		countBadge.style.display = "none";
		notif.appendChild(countBadge);

		const header = document.createElement("div");
		header.classList.add("notif-header");

		const iconElem = document.createElement("i");
		iconElem.className = `fa-solid ${icon || 'fa-bell'} notif-icon`;
		iconElem.style.color = color || "#fff";

		const titleElem = document.createElement("div");
		titleElem.classList.add("notif-title");
		titleElem.innerText = title || "Notification";

		header.appendChild(iconElem);
		header.appendChild(titleElem);
		notif.appendChild(header);


		const messageElem = document.createElement("div");
		messageElem.classList.add("notif-message");
		messageElem.innerText = message || "";
		notif.appendChild(messageElem);


        const countElem = document.createElement("div");
        countElem.classList.add("notif-count");
        countElem.innerText = "";
        notif.appendChild(countElem);

		const progressContainer = document.createElement("div");
		progressContainer.classList.add("progress-bar");

		const progress = document.createElement("div");
		progress.classList.add("progress");
		progress.style.backgroundColor = color || "#fff";
		progress.style.animation = `shrink ${duration || 3000}ms linear forwards`;

		progressContainer.appendChild(progress);
		notif.appendChild(progressContainer);

		container.appendChild(notif);

		try {
			document.getElementById("notifSound").volume = 0.2;
			document.getElementById("notifSound").play();
		} catch (e) { }

		const notifData = {
			id,
			element: notif,
			count: 1,
			countElem: countBadge
		};

		activeNotifs.push(notifData);

		progress.addEventListener("animationend", () => {
            notif.remove();
            const index = activeNotifs.indexOf(notifData);
            if (index > -1) activeNotifs.splice(index, 1);
        });
	}
});

const style = document.createElement("style");
style.innerHTML = `
@keyframes shrink {
    from { width: 100%; }
    to { width: 0%; }
}
@keyframes fadeOut {
    from { opacity: 1; transform: translateX(0); }
    to { opacity: 0; transform: translateX(50px); }
}
.notification {
    position: relative;
    overflow: visible;
}
.notif-badge {
    position: absolute;
    top: 4px;
    right: 4px;
    background: red;
    color: white;
    font-size: 12px;
    font-weight: bold;
    padding: 2px 6px;
    border-radius: 10px;
    min-width: 18px;
    text-align: center;
    display: none;
    align-items: center;
    justify-content: center;
    z-index: 2;
}`;
document.head.appendChild(style);