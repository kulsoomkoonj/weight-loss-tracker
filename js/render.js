// Safe DOM helpers for user-entered and untrusted text.
(function (root) {
    function renderLoggedFoodList(listEl, foods, onDelete) {
        listEl.replaceChildren();

        if (!foods || foods.length === 0) {
            const empty = document.createElement("li");
            empty.className = "logged-item text-muted text-center";
            empty.style.display = "block";
            empty.style.textAlign = "center";
            empty.textContent = "No food items logged for today.";
            listEl.appendChild(empty);
            return;
        }

        foods.forEach((item) => {
            const li = document.createElement("li");
            li.className = "logged-item";

            const info = document.createElement("div");
            info.className = "food-info";

            const nameEl = document.createElement("strong");
            nameEl.textContent = item.name == null ? "" : String(item.name);

            const timeEl = document.createElement("span");
            timeEl.style.fontSize = "0.75rem";
            timeEl.style.color = "var(--text-muted)";
            timeEl.textContent = item.timestamp == null ? "" : String(item.timestamp);

            info.append(nameEl, timeEl);

            const actions = document.createElement("div");
            actions.style.display = "flex";
            actions.style.alignItems = "center";

            const caloriesEl = document.createElement("span");
            caloriesEl.className = "item-cal";
            caloriesEl.textContent = `${item.calories} kcal`;

            const deleteBtn = document.createElement("button");
            deleteBtn.className = "btn-remove-item";
            deleteBtn.type = "button";
            deleteBtn.title = "Delete";
            deleteBtn.addEventListener("click", (event) => {
                event.stopPropagation();
                if (typeof onDelete === "function") {
                    onDelete(item.id);
                }
            });

            const icon = document.createElement("i");
            icon.setAttribute("data-lucide", "trash-2");
            icon.style.width = "16px";
            icon.style.height = "16px";
            deleteBtn.appendChild(icon);

            actions.append(caloriesEl, deleteBtn);
            li.append(info, actions);
            listEl.appendChild(li);
        });
    }

    function renderScanComponents(listEl, components) {
        listEl.replaceChildren();
        (components || []).forEach((comp) => {
            const li = document.createElement("li");
            li.style.display = "flex";
            li.style.justifyContent = "space-between";
            li.style.padding = "0.25rem 0";
            li.style.borderBottom = "1px dotted rgba(255, 255, 255, 0.05)";

            const label = document.createElement("span");
            const name = comp && comp.name != null ? String(comp.name) : "";
            const portion = comp && comp.portion != null ? String(comp.portion) : "";
            label.textContent = `${name} (${portion})`;

            const caloriesEl = document.createElement("span");
            caloriesEl.className = "text-teal";
            caloriesEl.textContent = `${comp && comp.calories != null ? comp.calories : 0} kcal`;

            li.append(label, caloriesEl);
            listEl.appendChild(li);
        });
    }

    function renderRoutineBreakdown(container, breakdown) {
        container.replaceChildren();
        (breakdown || []).forEach((section) => {
            (section.items || []).forEach((item) => {
                const row = document.createElement("div");
                row.className = "calorie-item-row";

                const left = document.createElement("div");
                const meal = document.createElement("span");
                meal.className = "label-meal";
                meal.textContent = section.meal == null ? "" : String(section.meal);

                const detail = document.createElement("span");
                const itemName = item && item.name != null ? String(item.name) : "";
                const portion = item && item.portion != null ? String(item.portion) : "";
                detail.textContent = `${itemName} (${portion})`;

                left.append(meal, detail);

                const caloriesEl = document.createElement("strong");
                caloriesEl.textContent = `${item && item.calories != null ? item.calories : 0} kcal`;

                row.append(left, caloriesEl);
                container.appendChild(row);
            });
        });
    }

    const api = {
        renderLoggedFoodList,
        renderScanComponents,
        renderRoutineBreakdown
    };

    root.SehatRender = api;
    if (typeof module !== "undefined" && module.exports) {
        module.exports = api;
    }
})(typeof globalThis !== "undefined" ? globalThis : this);
