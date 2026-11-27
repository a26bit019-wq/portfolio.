
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Segoe UI', Arial, sans-serif;
    background: #f2f5fc;
    color: #243047;
    min-height: 100vh;
}

/* HEADER */

.header {
    background: linear-gradient(120deg, #243b80, #526fe0);
    color: white;
    padding: 20px 7%;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.logo {
    font-size: 24px;
    font-weight: 800;
}

.header p {
    font-size: 14px;
    opacity: 0.9;
}

/* MAIN CONTAINER */

.container {
    max-width: 1250px;
    margin: auto;
    padding: 35px 20px;
}

.intro {
    text-align: center;
    margin-bottom: 35px;
}

.intro h1 {
    font-size: 32px;
    color: #253c82;
    margin-bottom: 10px;
}

.intro p {
    color: #69758b;
    font-size: 15px;
    line-height: 1.6;
}

/* TWO COLUMN LAYOUT */

.main-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 25px;
    align-items: start;
}

/* CARDS */

.card {
    background: white;
    border-radius: 18px;
    padding: 25px;
    box-shadow: 0 8px 30px rgba(38, 55, 100, 0.08);
}

.card-heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 25px;
}

.card-heading h2 {
    font-size: 21px;
    color: #293d79;
}

.tag {
    background: #eaf0ff;
    color: #425fc4;
    padding: 6px 13px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: bold;
}

/* INPUT AREA */

label {
    display: block;
    font-weight: 600;
    margin-bottom: 10px;
}

textarea {
    width: 100%;
    height: 220px;
    resize: vertical;
    padding: 16px;
    border: 1.5px solid #dce3f0;
    border-radius: 12px;
    font-family: inherit;
    font-size: 14px;
    line-height: 1.7;
    outline: none;
    transition: 0.3s;
    color: #26334d;
}

textarea:focus {
    border-color: #536ee0;
    box-shadow: 0 0 0 3px rgba(83, 110, 224, 0.12);
}

.helper {
    color: #8590a4;
    font-size: 12px;
    margin-top: 10px;
    line-height: 1.5;
}

/* BUTTONS */

.button-group {
    display: flex;
    gap: 12px;
    margin-top: 22px;
}

button {
    border: none;
    padding: 13px 20px;
    border-radius: 10px;
    font-size: 14px;
    font-weight: 700;
    cursor: pointer;
    transition: 0.3s ease;
}

.check-btn {
    background: #4968d8;
    color: white;
    flex: 1;
}

.check-btn:hover {
    background: #304bb4;
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(73, 104, 216, 0.25);
}

.clear-btn {
    background: #eef1f7;
    color: #45516b;
}

.clear-btn:hover {
    background: #dce2ed;
    transform: translateY(-2px);
}

/* ERROR */

.error-message {
    color: #dc3545;
    font-size: 13px;
    margin-top: 12px;
    font-weight: 600;
}

/* SAMPLE PROMPT */

.sample-box {
    margin-top: 25px;
    padding: 18px;
    background: #f3f6ff;
    border-radius: 12px;
    border-left: 4px solid #5874df;
}

.sample-box h3 {
    font-size: 15px;
    margin-bottom: 10px;
    color: #344d9d;
}

.sample-box p {
    color: #68758d;
    font-size: 13px;
    line-height: 1.7;
}

.sample-btn {
    background: white;
    color: #4968d8;
    border: 1px solid #d9e0fa;
    margin-top: 12px;
    padding: 9px 14px;
    font-size: 12px;
}

.sample-btn:hover {
    background: #e5ebff;
}

/* SCORE */

.score-section {
    text-align: center;
    padding: 10px 0 25px;
}

.score-circle {
    width: 125px;
    height: 125px;
    border: 9px solid #e8edff;
    border-radius: 50%;
    margin: auto auto 15px;
    display: flex;
    justify-content: center;
    align-items: center;
    color: #4968d8;
    font-size: 35px;
    font-weight: 800;
    background: #f8f9ff;
}

.score-circle small {
    font-size: 13px;
    font-weight: 500;
    margin-top: 20px;
}

.score-section h3 {
    font-size: 21px;
    color: #293e80;
    margin-bottom: 7px;
}

.score-section p {
    color: #8791a5;
    font-size: 13px;
}

/* PROGRESS BAR */

.progress-section {
    margin: 10px 0 30px;
}

.progress-heading {
    display: flex;
    justify-content: space-between;
    font-size: 13px;
    font-weight: 600;
    margin-bottom: 10px;
}

.progress-track {
    width: 100%;
    height: 13px;
    background: #e9edf5;
    border-radius: 20px;
    overflow: hidden;
}

.progress-bar {
    width: 0%;
    height: 100%;
    background: linear-gradient(90deg, #526de0, #24c58a);
    border-radius: 20px;
    transition: width 1.2s ease;
}

/* COMPONENT RESULTS */

.components-section h3,
.suggestion-section h3 {
    font-size: 16px;
    margin-bottom: 15px;
    color: #34436a;
}

#componentResults {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.component {
    display: grid;
    grid-template-columns: 1fr 35px 95px;
    align-items: center;
    background: #f8f9fc;
    padding: 13px;
    border-radius: 9px;
    font-size: 13px;
}

.component b {
    text-align: right;
    color: #78839a;
    font-size: 12px;
}

.detected {
    color: #13a36d;
    font-size: 19px;
    font-weight: bold;
}

.missing {
    color: #e34c59;
    font-size: 19px;
    font-weight: bold;
}

.pending {
    color: #9ba5b5;
    text-align: center;
}

/* SUGGESTIONS */

.suggestion-section {
    margin-top: 25px;
}

.suggestion-item {
    padding: 12px;
    background: #fff5f4;
    border-left: 3px solid #e85b64;
    border-radius: 8px;
    margin-bottom: 9px;
    font-size: 12px;
    color: #80565b;
    line-height: 1.6;
}

.success-message {
    padding: 14px;
    background: #e9faf2;
    color: #128354;
    border-radius: 9px;
    font-size: 13px;
}

/* FOOTER */

footer {
    text-align: center;
    padding: 30px 0 10px;
    color: #9099aa;
    font-size: 12px;
}

/* MOBILE RESPONSIVENESS */

@media (max-width: 850px) {

    .main-grid {
        grid-template-columns: 1fr;
    }

    .intro h1 {
        font-size: 26px;
    }
}

@media (max-width: 500px) {

    .header {
        flex-direction: column;
        gap: 8px;
        text-align: center;
    }

    .container {
        padding: 25px 13px;
    }

    .card {
        padding: 18px;
    }

    .intro h1 {
        font-size: 23px;
    }

    .card-heading h2 {
        font-size: 17px;
    }

    .button-group {
        flex-direction: column;
    }

    .component {
        grid-template-columns: 1fr 30px 85px;
    }
}
