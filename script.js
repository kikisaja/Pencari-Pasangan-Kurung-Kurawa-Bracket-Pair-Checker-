// --- AMBIL ELEMEN DOM ---
const codeInput = document.getElementById("code-input");
const statusBar = document.getElementById("status-bar");
const statusText = document.getElementById("status-text");

// --- FUNGSI ALGORITMA STACK PENGECEK KURUNG ---
function checkBrackets() {
    const text = codeInput.value;

    if (!text.trim()) {
        statusBar.className = "status-bar valid";
        statusText.textContent = "Kotak kode masih kosong.";
        return;
    }

    let stack = [];
    let bracketPairs = {
        ")": "(",
        "}": "{",
        "]": "["
    };

    let isBalanced = true;
    let errorMessage = "Semua pasangan kurung seimbang! ✨";

    for (let i = 0; i < text.length; i++) {
        let char = text[i];

        // Jika karakter adalah kurung buka, masukkan ke stack
        if (char === "(" || char === "{" || char === "[") {
            stack.push(char);
        } 
        // Jika karakter adalah kurung tutup
        else if (char === ")" || char === "}" || char === "]") {
            // Jika stack kosong atau elemen teratas tidak cocok dengan pasangan
            if (stack.length === 0 || stack[stack.length - 1] !== bracketPairs[char]) {
                isBalanced = false;
                errorMessage = `Error: Ditemukan '${char}' yang tidak seimbang pada karakter ke-${i + 1}! ❌`;
                break;
            } else {
                stack.pop(); // Keluarkan pasangan yang cocok dari stack
            }
        }
    }

    // Jika setelah perulangan masih ada sisa kurung buka di stack
    if (isBalanced && stack.length > 0) {
        isBalanced = false;
        errorMessage = "Error: Ada kurung buka yang belum ditutup! ❌";
    }

    // Perbarui Tampilan Status Bar
    if (isBalanced) {
        statusBar.className = "status-bar valid";
        statusText.textContent = errorMessage;
    } else {
        statusBar.className = "status-bar invalid";
        statusText.textContent = errorMessage;
    }
}

// --- EVENT LISTENERS ---
codeInput.addEventListener("input", checkBrackets);

// Inisialisasi awal
checkBrackets();
