/* API Testing Page - Form and Results Handler */

const sampleResponses = {
    "PAN-GST Link Verification": {
        accountNumber: "1234567890",
        panNumber: "ABCD123456",
        gstNumber: "18AABCK1234H1Z0",
        linkStatus: "Verified",
        statusCode: 200,
    },
    "GST Number Search": {
        gstNumber: "18AABCK1234H1Z0",
        businessName: "ABC Company Private Limited",
        registrationDate: "2015-06-25",
        status: "Active",
        statusCode: 200,
    },
    "Email Verification": {
        email: "hari@isystech.net",
        valid: true,
        deliverable: true,
        disposable: false,
        verificationStatus: "Verified",
        statusCode: 200,
    },
    "Name Similarity Match": {
        inputName: "John Doe",
        similarityScore: 92.5,
        matchFound: true,
        statusCode: 200,
    },
    "PAN Verification": {
        panNumber: "ABCD123456",
        holderName: "John Doe",
        panStatus: "Active",
        statusCode: 200,
    },
    "Company Name Search": {
        companyName: "ABC Corporation Private Limited",
        cin: "U12345XY2020ABC123456",
        companyStatus: "Active",
        statusCode: 200,
    },
    "GSTIN Validity Check": {
        gstin: "18AABCK1234H1Z0",
        validity: "Valid",
        statusCode: 200,
    },
    "IFSC Code Lookup": {
        ifscCode: "SBIN0001234",
        bankName: "State Bank of India",
        branchName: "Mumbai Main Branch",
        statusCode: 200,
    },
    "Account Verification": {
        accountNumber: "1234567890123456",
        isValid: true,
        statusCode: 200,
    },
};

const apiInputConfigPageTesting = {
    "PAN-GST Link Verification": {
        inputLabel: "PAN Number:",
        inputPlaceholder: "Enter PAN number (e.g., ABCD123456)",
        inputHint: "Enter 10-character PAN",
        inputMaxLength: 10,
        inputPattern: "^[A-Z]{5}[0-9]{4}[A-Z]{1}$",
        forceUppercase: true,
    },
    "GST Number Search": {
        inputLabel: "GST Number:",
        inputPlaceholder: "Enter GST number (e.g., 18AABCK1234H1Z0)",
        inputHint: "Enter 15-character GSTIN",
        inputMaxLength: 15,
        inputPattern: "^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$",
        forceUppercase: true,
    },
    "Email Verification": {
        inputLabel: "Email Address:",
        inputPlaceholder: "Enter email address (e.g., hari@isystech.net)",
        inputHint: "Enter the email address you want to validate",
        inputMaxLength: 254,
        inputPattern: "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$",
        forceUppercase: false,
    },
    "Name Similarity Match": {
        inputLabel: "Full Name:",
        inputPlaceholder: "Enter full name (e.g., John Doe)",
        inputHint: "Enter full name to compare",
        inputMaxLength: 100,
        forceUppercase: false,
    },
    "PAN Verification": {
        inputLabel: "PAN Number:",
        inputPlaceholder: "Enter PAN number (e.g., ABCD123456)",
        inputHint: "Enter 10-character PAN",
        inputMaxLength: 10,
        inputPattern: "^[A-Z]{5}[0-9]{4}[A-Z]{1}$",
        forceUppercase: true,
    },
    "Company Name Search": {
        inputLabel: "Company Name:",
        inputPlaceholder: "Enter company name",
        inputHint: "Enter company name to search",
        inputMaxLength: 150,
        forceUppercase: false,
    },
    "GSTIN Validity Check": {
        inputLabel: "GSTIN:",
        inputPlaceholder: "Enter GSTIN (e.g., 18AABCK1234H1Z0)",
        inputHint: "Enter 15-character GSTIN",
        inputMaxLength: 15,
        inputPattern: "^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$",
        forceUppercase: true,
    },
    "IFSC Code Lookup": {
        inputLabel: "IFSC Code:",
        inputPlaceholder: "Enter IFSC code (e.g., SBIN0001234)",
        inputHint: "Enter 11-character IFSC code",
        inputMaxLength: 11,
        inputPattern: "^[A-Z]{4}0[A-Z0-9]{6}$",
        forceUppercase: true,
    },
    "Account Verification": {
        inputLabel: "Account Number:",
        inputPlaceholder: "Enter account number",
        inputHint: "Enter 16-digit account number",
        inputMaxLength: 16,
        inputPattern: "^[0-9]{16}$",
        forceUppercase: false,
    },
};

const apiDetailsConfigPageTesting = {
    "PAN-GST Link Verification": {
        description: "Verify PAN and link GST status. Check if a PAN is linked to one or more GSTs and retrieve detailed linkage information with verification status.",
        path: "/api/SearchByPan",
        category: "Verification",
    },
    "GST Number Search": {
        description: "Fetch complete GST details including legal name, status, and registration type. Perform fast and accurate GST number verification.",
        path: "/api/SearchByGst",
        category: "Verification",
    },
    "Email Verification": {
        description: "Validates email authenticity to reduce fraud, improve communication reliability, and enhance data quality.",
        path: "/api/EmailValidation",
        category: "Verification",
    },
    "Name Similarity Match": {
        description: "Compare and match names using similarity logic to identify likely matches across records.",
        path: "/api/CompareNames",
        category: "Verification",
    },
    "PAN Verification": {
        description: "Validate PAN details and verify active status.",
        path: "/api/VerifyPan",
        category: "Verification",
    },
    "Company Name Search": {
        description: "Search companies by name and retrieve key registration details.",
        path: "/api/SearchCompany",
        category: "Verification",
    },
    "GSTIN Validity Check": {
        description: "Check GSTIN validity and status for compliance use cases.",
        path: "/api/ValidateGstin",
        category: "Verification",
    },
    "IFSC Code Lookup": {
        description: "Lookup bank details using IFSC code.",
        path: "/api/LookupIfsc",
        category: "Verification",
    },
    "Account Verification": {
        description: "Verify bank account details against provided account information.",
        path: "/api/VerifyAccount",
        category: "Verification",
    },
};

document.addEventListener("DOMContentLoaded", () => {
    const urlParams = new URLSearchParams(window.location.search);
    const apiName = urlParams.get("api") || "Email Verification";

    setupFormForAPI(apiName);
    attachEventHandlers(apiName);
});

function setupFormForAPI(apiName) {
    const config = apiInputConfigPageTesting[apiName] || apiInputConfigPageTesting["Email Verification"];
    const detailsConfig = apiDetailsConfigPageTesting[apiName] || apiDetailsConfigPageTesting["Email Verification"];

    const apiTitlePage = document.querySelector(".api-form-panel-title");
    const inputField = document.querySelector("#apiTestingInput");
    const inputLabel = document.querySelector(".api-testing-input-label");
    const inputHint = document.querySelector(".api-testing-input-hint");
    const detailsName = document.querySelector("#apiDetailsNamePage");
    const detailsDescription = document.querySelector("#apiDetailsDescriptionPage");
    const detailsPath = document.querySelector("#apiDetailsPathPage");
    const detailsCategory = document.querySelector("#apiDetailsCategoryPage");

    if (apiTitlePage) {
        apiTitlePage.textContent = "API Testing Interface";
    }

    if (inputLabel) {
        inputLabel.textContent = config.inputLabel;
    }

    if (inputField) {
        inputField.placeholder = config.inputPlaceholder;
        inputField.maxLength = config.inputMaxLength;
        inputField.value = "";

        if (config.inputPattern) {
            inputField.pattern = config.inputPattern;
        } else {
            inputField.removeAttribute("pattern");
        }
    }

    if (inputHint) {
        inputHint.textContent = config.inputHint;
    }

    if (detailsName) {
        detailsName.textContent = apiName;
    }

    if (detailsDescription) {
        detailsDescription.textContent = detailsConfig.description;
    }

    if (detailsPath) {
        detailsPath.textContent = detailsConfig.path;
    }

    if (detailsCategory) {
        const categoryClass = detailsConfig.category === "OCR" ? "post-btn-ocr" : "post-btn-verify";
        detailsCategory.innerHTML = `<button class="post-btn ${categoryClass}" type="button">${detailsConfig.category}</button>`;
    }
}

function attachEventHandlers(apiName) {
    const form = document.querySelector("#apiTestingFormPage");
    const backBtn = document.querySelector(".api-action-back-btn");
    const inputField = document.querySelector("#apiTestingInput");

    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            handleFormSubmit(apiName);
        });
    }

    if (backBtn) {
        backBtn.addEventListener("click", () => {
            showFormPanel();
        });
    }

    if (inputField) {
        inputField.addEventListener("input", () => {
            clearInputError(inputField);

            const config = apiInputConfigPageTesting[apiName] || apiInputConfigPageTesting["Email Verification"];
            if (config.forceUppercase) {
                inputField.value = inputField.value.toUpperCase();
            }
        });
    }
}

function handleFormSubmit(apiName) {
    const inputField = document.querySelector("#apiTestingInput");
    const inputValue = inputField ? inputField.value.trim() : "";

    const config = apiInputConfigPageTesting[apiName] || apiInputConfigPageTesting["Email Verification"];

    if (!inputValue) {
        showInputError(inputField, "Input is required");
        return;
    }

    if (config.inputPattern) {
        const pattern = new RegExp(config.inputPattern);
        if (!pattern.test(inputValue)) {
            showInputError(inputField, "Please enter a valid value");
            return;
        }
    }

    clearInputError(inputField);

    const response = generateResponse(apiName, inputValue);
    populateResults(response);
    showResultsPanel();
}

function generateResponse(apiName, inputValue) {
    const baseResponse = sampleResponses[apiName] || sampleResponses["Email Verification"];

    return {
        ...baseResponse,
        input: inputValue,
        timestamp: new Date().toISOString(),
        responseTime: Math.random() * 500 + 100,
    };
}

function populateResults(response) {
    const responseTime = Math.round(response.responseTime || 150);
    const responseSize = JSON.stringify(response).length;

    const responseTimeEl = document.querySelector(".api-response-time");
    const responseSizeEl = document.querySelector(".api-response-size");
    const responseBodyPre = document.querySelector("#responseBodyPrePage");

    if (responseTimeEl) {
        responseTimeEl.textContent = responseTime + "ms";
    }

    if (responseSizeEl) {
        responseSizeEl.textContent = responseSize + " bytes";
    }

    if (responseBodyPre) {
        responseBodyPre.textContent = JSON.stringify(response, null, 2);
    }
}

function showFormPanel() {
    const formPanel = document.querySelector(".api-form-panel");
    const resultsPanel = document.querySelector(".api-results-panel");

    if (formPanel) formPanel.style.display = "block";
    if (resultsPanel) resultsPanel.style.display = "none";

    const form = document.querySelector("#apiTestingFormPage");
    if (form) form.reset();
}

function showResultsPanel() {
    const formPanel = document.querySelector(".api-form-panel");
    const resultsPanel = document.querySelector(".api-results-panel");

    if (formPanel) formPanel.style.display = "none";
    if (resultsPanel) resultsPanel.style.display = "block";
}

function showInputError(inputElement, message) {
    if (!inputElement) return;

    inputElement.classList.add("input-error");

    let errorMsg = document.querySelector(".api-testing-input-error");
    if (!errorMsg) {
        errorMsg = document.createElement("p");
        errorMsg.className = "api-testing-input-error";
        inputElement.parentNode.appendChild(errorMsg);
    }

    errorMsg.textContent = message;
    errorMsg.style.color = "#d93a3a";
    errorMsg.style.fontSize = "0.85rem";
    errorMsg.style.marginTop = "4px";
}

function clearInputError(inputElement) {
    if (!inputElement) return;

    inputElement.classList.remove("input-error");

    const errorMsg = inputElement.parentNode.querySelector(".api-testing-input-error");
    if (errorMsg) {
        errorMsg.remove();
    }
}
