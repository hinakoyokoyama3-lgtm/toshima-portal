let selectedTown = {
    name: "池袋3丁目北町会",
    description:
        "地域の防災・防犯活動や、住民同士の交流イベントを行っています。",
    townPageDescription:
        "地域の防災・防犯活動や清掃活動、夏祭りなどのイベントを開催しています。",
    fee: "月額200円",
    mapAddress: "東京都豊島区池袋3丁目"
};

function hideAllPages() {
    document.getElementById("homePage").style.display = "none";
    document.getElementById("searchPage").style.display = "none";
    document.getElementById("resultPage").style.display = "none";
    document.getElementById("townPage").style.display = "none";
    document.getElementById("eventPage").style.display = "none";
    document.getElementById("joinPage").style.display = "none";
    document.getElementById("completePage").style.display = "none";
}

function showHomePage() {
    hideAllPages();

    document.getElementById("homePage").style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function showSearchPage() {
    hideAllPages();

    document.getElementById("searchPage").style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function searchTown() {
    const addressInput = document.getElementById("address");

    const address = addressInput.value
        .trim()
        .replace(/\s/g, "");

    if (address === "") {
        alert("住所を入力してください");
        addressInput.focus();
        return;
    }

    if (
        address.includes("池袋3丁目") ||
        address.includes("池袋三丁目")
    ) {
        selectedTown = {
            name: "池袋3丁目北町会",
            description:
                "防災・防犯活動や清掃活動、地域交流イベントを行っています。",
            townPageDescription:
                "池袋3丁目の地域住民が協力し、防災・防犯活動や清掃活動、夏祭りなどを開催しています。",
            fee: "月額200円",
            mapAddress: "東京都豊島区池袋3丁目"
        };
    } else if (
        address.includes("南池袋2丁目") ||
        address.includes("南池袋二丁目")
    ) {
        selectedTown = {
            name: "南池袋二丁目町会",
            description:
                "地域の交流活動や防災訓練、季節のイベントを行っています。",
            townPageDescription:
                "南池袋二丁目を中心に、防災活動や地域交流イベントを実施しています。",
            fee: "月額250円",
            mapAddress: "東京都豊島区南池袋2丁目"
        };
    } else if (
        address.includes("西池袋")
    ) {
        selectedTown = {
            name: "西池袋町会",
            description:
                "住民同士の交流や地域の安全を守る活動を行っています。",
            townPageDescription:
                "西池袋地域で、防犯パトロールや清掃活動、交流イベントを行っています。",
            fee: "月額200円",
            mapAddress: "東京都豊島区西池袋"
        };
    } else {
        alert(
            "入力された住所に対応する町会が見つかりませんでした。\n\n" +
            "デモでは「池袋3丁目」「南池袋2丁目」「西池袋」のいずれかを入力してください。"
        );

        return;
    }

    updateTownInformation();

    hideAllPages();

    document.getElementById("resultPage").style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function updateTownInformation() {
    document.getElementById("resultTownName").textContent =
        selectedTown.name;

    document.getElementById("resultTownDescription").textContent =
        selectedTown.description;

    document.getElementById("resultTownFee").textContent =
        selectedTown.fee;

    document.getElementById("townPageName").textContent =
        selectedTown.name;

    document.getElementById("townPageDescription").textContent =
        selectedTown.townPageDescription;

    document.getElementById("eventTownName").textContent =
        selectedTown.name;

    document.getElementById("joinTownName").textContent =
        selectedTown.name;

    document.getElementById("completeTownName").textContent =
        selectedTown.name;

    const encodedAddress = encodeURIComponent(
        selectedTown.mapAddress
    );

    document.getElementById("mapFrame").src =
        "https://www.google.com/maps?q=" +
        encodedAddress +
        "&output=embed";

    document.getElementById("mapLink").href =
        "https://www.google.com/maps/search/?api=1&query=" +
        encodedAddress;
}

function showResultPage() {
    updateTownInformation();

    hideAllPages();

    document.getElementById("resultPage").style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function showTownPage() {
    updateTownInformation();

    hideAllPages();

    document.getElementById("townPage").style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function showEventPage() {
    updateTownInformation();

    hideAllPages();

    document.getElementById("eventPage").style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function showJoinPage() {
    updateTownInformation();

    hideAllPages();

    document.getElementById("joinPage").style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function completeJoin() {
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const ageInput = document.getElementById("age");
    const residentTypeInput =
        document.getElementById("residentType");

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const age = ageInput.value;
    const residentType = residentTypeInput.value;

    if (name === "") {
        alert("お名前を入力してください");
        nameInput.focus();
        return;
    }

    if (email === "") {
        alert("メールアドレスを入力してください");
        emailInput.focus();
        return;
    }

    if (
        !email.includes("@") ||
        email.startsWith("@") ||
        email.endsWith("@")
    ) {
        alert("正しいメールアドレスを入力してください");
        emailInput.focus();
        return;
    }

    if (age === "") {
        alert("年代を選択してください");
        ageInput.focus();
        return;
    }

    if (residentType === "") {
        alert("居住者区分を選択してください");
        residentTypeInput.focus();
        return;
    }

    updateTownInformation();

    hideAllPages();

    document.getElementById("completePage").style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function showEnglishMessage() {
    alert(
        "英語表示は今後の実装を想定したデモ機能です。\n\n" +
        "将来的には日本語・英語・中国語などへの対応を想定しています。"
    );
}

function showDisasterMessage() {
    alert(
        "防災・防犯情報画面は今後の実装を想定しています。\n\n" +
        "避難所、防災訓練、不審者情報、災害時のお知らせなどを掲載します。"
    );
}

document.addEventListener(
    "DOMContentLoaded",
    function () {
        updateTownInformation();

        const addressInput =
            document.getElementById("address");

        addressInput.addEventListener(
            "keydown",
            function (event) {
                if (event.key === "Enter") {
                    searchTown();
                }
            }
        );
    }
);