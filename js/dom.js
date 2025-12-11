document.getElementById("buttondiem").onclick = function () {
    let diemchuan = Number(document.getElementById("diemchuan").value);
    let m1 = Number(document.getElementById("mon1").value);
    let m2 = Number(document.getElementById("mon2").value);
    let m3 = Number(document.getElementById("mon3").value);

    let khuvuc = document.getElementById("khuvuc").value.toUpperCase();
    let doituong = Number(document.getElementById("doituong").value);

    // Điểm ưu tiên khu vực
    let diemKV = 0;
    if (khuvuc === "A") diemKV = 2;
    else if (khuvuc === "B") diemKV = 1;
    else if (khuvuc === "C") diemKV = 0.5;

    // Điểm ưu tiên đối tượng
    let diemDT = 0;
    if (doituong === 1) diemDT = 2.5;
    else if (doituong === 2) diemDT = 1.5;
    else if (doituong === 3) diemDT = 1;

    // Kiểm tra môn 0 điểm
    if (m1 === 0 || m2 === 0 || m3 === 0) {
        document.getElementById("resultdiem").textContent =
            "Rớt vì có môn bị 0 điểm.";
        return;
    }

    // Tính tổng điểm
    let tongDiem = m1 + m2 + m3 + diemKV + diemDT;

    // Xét đậu rớt
    let ketqua = 0;
    if (ketqua = tongDiem >= diemchuan) { isValiddiem = true; }
    else if (ketqua = tongDiem < diemchuan) { isValiddiem = false; }


    let resultdiem = document.getElementById("resultdiem");
    if (isValiddiem) {
        resultdiem.innerHTML = `bạn đã đậu tổng điểm: ${tongDiem}`;
    } else {
        resultdiem.innerHTML = `bạn đã rớt tổng điểm: ${tongDiem}`;
    }
}

document.getElementById("buttonele").onclick = function () {
    let name = document.getElementById("name").value;
    let eletricnumber = Number(document.getElementById("eletricnumber").value);
    let tien = 0;

    if (eletricnumber <= 50) {
        tien = eletricnumber * 500;
    }
    else if (eletricnumber <= 100) {
        tien = 50 * 500 + (eletricnumber - 50) * 650;
    }
    else if (eletricnumber <= 200) {
        tien = 50 * 500 + 50 * 650 + (eletricnumber - 100) * 850;
    }
    else if (eletricnumber <= 350) {
        tien = 50 * 500 + 50 * 650 + 100 * 850 + (eletricnumber - 200) * 1100;
    }
    else {
        tien = 50 * 500 + 50 * 650 + 100 * 850 + 150 * 1100 + (eletricnumber - 350) * 1300;
    }
    let resultele = document.getElementById("resultele");
    resultele.innerHTML = `tên khách hàng : ${name} - số tiền phải trả là ${tien}`;
}

document.getElementById("buttonthue").onclick = function () {
    let thuename = document.getElementById("hoten").value;
    let income = Number(document.getElementById("thunhap").value);
    let depend = Number(document.getElementById("songuoi").value);

    // Tính thu nhập chịu thuế
    let taxableIncome = income - 4e+6 - depend * 1.6e+6;

    if (taxableIncome <= 0) {
        document.getElementById("result").innerHTML =
            `Họ tên: <b>${thuename}</b><br>Không phải đóng thuế.`;
        return;
    }

    let taxRate = 0;

    if (taxableIncome <= 60e+6) taxRate = 5;
    else if (taxableIncome <= 120e+6) taxRate = 10;
    else if (taxableIncome <= 210e+6) taxRate = 15;
    else if (taxableIncome <= 384e+6) taxRate = 20;
    else if (taxableIncome <= 624e+6) taxRate = 25;
    else if (taxableIncome <= 960e+6) taxRate = 30;
    else taxRate = 35;

    // Thuế phải đóng
    let tax = taxableIncome * taxRate / 100;

    // Định dạng số đẹp
    let format = new Intl.NumberFormat("vi-VN");

    let resultthue = document.getElementById("resultthue");
    resultthue.innerHTML =
        `Họ tên: <b>${thuename}</b><br>
        Thu nhập chịu thuế: <b>${format.format(taxableIncome)} triệu</b><br>
        Thuế suất: <b>${taxRate}%</b><br>
        Tiền thuế phải nộp: <b>${format.format(tax)} triệu</b>`;
}

// document.getElementById("customerType").onchange = function () {

//     let type = document.getElementById("customerType").value;
//     let conn = document.getElementById("connections");

//     if (type === "business") {
//         conn.disabled = false;
//     } else {
//         conn.value = "";
//         conn.disabled = true;
//     }
// }

function toggleConnections() {
    let type = document.getElementById("customerType").value;
    let conn = document.getElementById("connections");

    if (type === "business") {
        conn.disabled = false;
    } else {
        conn.disabled = true;
        conn.value = "";
    }
}

document.getElementById("buttontiencap").onclick = function () {

    let id = document.getElementById("id").value; 
    let type = document.getElementById("customerType").value;
    let premium = Number(document.getElementById("premium").value);
    let connections = Number(document.getElementById("connections").value);

    let total = 0;

    if (type === "resident") {
        total = 4.5 + 20.5 + premium * 7.5;
    } else {
        let fee = 15 + 75 + premium * 50;

        if (connections > 10) {
            fee += (connections - 10) * 5;
        }

        total = fee;
    }

    let formatUSD = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD"
    });

    document.getElementById("resulttiencap").innerHTML =
        `
        Mã khách hàng: <b>${id}</b><br>
        Loại khách hàng: <b>${type === "resident" ? "Nhà dân" : "Doanh nghiệp"}</b><br>
        Số tiền phải trả: <b>${formatUSD.format(total)}</b>
    `;
}



