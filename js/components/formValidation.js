function initFormValidation() {
  const nameInp = document.querySelector("#name");
  nameInp.setAttribute("name", "name");

  const emailInp = document.querySelector("#email");
  emailInp.setAttribute("name", "email");

  const checkbox = document.querySelector("#agree");
  checkbox.setAttribute("name", "agree");

  const validator = new JustValidate(".questions__form");

  validator
    .addField(document.querySelector("#name"), [
      {
        rule: "required",
        errorMessage: "Необходимо ввести имя",
      },
      {
        rule: "minLength",
        value: 3,
        errorMessage: "Слишком короткое Имя",
      },
      {
        rule: "maxLength",
        value: 20,
        errorMessage: "Слишком длинное Имя",
      },
    ])
    .addField(document.querySelector("#email"), [
      {
        rule: "required",
        errorMessage: "Необходимо ввести почту",
      },

      {
        rule: "email",
        errorMessage: "Некорректная почта ",
      },
    ])

    .addField(document.querySelector("#agree"), [
      {
        rule: "required",
        errorMessage: "Необходимо подтвердить согласие",
      },
    ])

    .onSuccess((event) => {
      const form = event.currentTarget;
      const formData = new FormData(form);

      const data = {
        name: formData.get("name"),
        email: formData.get("email"),
        agree: formData.get("agree") === "on",
      };

      fetch("https://httpbin.org/post", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })
        .then((response) => {
          if (response.ok) {
            showModal("Форма успешно отправлена", "success");
            form.reset();
          } else {
            showModal("Ошибка отправки формы", "error");
          }
        })
        .catch((error) => {
          showModal("Ошибка отправки формы", error);
        });
    });
}
initFormValidation();

function showModal(message, type) {
  const divModal = document.createElement("div");
  divModal.classList.add("modal");

  const modalText = document.createElement("span");
  modalText.textContent = message;

  const closeModal = document.createElement("button");
  closeModal.textContent = "X";

  closeModal.addEventListener("click", () => {
    divModal.remove();
  });

  divModal.append(modalText, closeModal);

  document.body.append(divModal);
}
