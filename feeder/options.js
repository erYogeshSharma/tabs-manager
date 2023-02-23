class Login {
  constructor(form, fields) {
    this.form = form;
    this.fields = fields;
    this.validateonSubmit();
  }

  validateonSubmit() {
    let self = this;

    this.form.addEventListener("submit", (e) => {
      e.preventDefault();

      var error = 0;
      var data = {};
      self.fields.forEach((field) => {
        const input = document.querySelector(`#${field}`);
        if (self.validateFields(input) == false) {
          error++;
        } else {
          if (field === "isSignUp") {
            data = { ...data, [field]: input.checked };
          } else {
            data = { ...data, [field]: input.value.trim() };
          }
        }
      });
      if (error == 0) {
        fetch("http://localhost:5000/user", {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        })
          .then((response) => {
            if (response.ok) {
              return response.json();
            }
          })
          .then((data) => {
            chrome.storage.sync.set({ token: data.token }).then(() => {
              console.log("Auth Successfull!", data.token);
            });
            chrome.storage.sync.get(["token"]).then((result) => {
              return result.token;
            });
          })
          .then((msg) => {
            console.log(msg);
          });
      }
    });
  }

  validateFields(field) {
    if (field.value.trim() === "") {
      this.setStatus(field, `${field.previousElementSibling.innerText} cannot be blank`, "error");
      return false;
    } else {
      if (field.type == "password") {
        if (field.value.length < 8) {
          this.setStatus(field, `${field.previousElementSibling.innerText} must be at least 8 characters`, "error");
          return false;
        } else {
          this.setStatus(field, null, "success");
          return true;
        }
      } else {
        this.setStatus(field, null, "success");
        return true;
      }
    }
  }

  setStatus(field, message, status) {
    const errorMessage = field.parentElement.querySelector(".error-message");

    if (status == "success") {
      if (errorMessage) {
        errorMessage.innerText = "";
      }
      field.classList.remove("input-error");
    }

    if (status == "error") {
      errorMessage.innerText = message;
      field.classList.add("input-error");
    }
  }
}

const form = document.querySelector(".loginForm");
if (form) {
  const fields = ["name", "code", "isSignUp"];
  const validator = new Login(form, fields);
}
