// helpers/geminiAi.js
const { GoogleGenAI } = require("@google/genai")

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_AI_API_KEY
})

async function generateDatePlan(senderProfile, receiverProfile) {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Rancanglah rencana kencan romantis untuk dua orang berdasarkan profil berikut:
            
            Orang 1:
            - Gender: ${senderProfile.gender}
            - Mencari: ${senderProfile.lookingFor}
            - Minat: ${senderProfile.interest}
            - Kota: ${senderProfile.city}
            - Foto profile: ${senderProfile.photos}
            - Pendidikan: ${senderProfile.education}
        
            Orang 2:
            - Gender: ${receiverProfile.gender}
            - Mencari: ${receiverProfile.lookingFor}
            - Minat: ${receiverProfile.interest}
            - Kota: ${receiverProfile.city}
            - Foto profile: ${receiverProfile.photos}
            - Pendidikan: ${receiverProfile.education}
        
            Berikan rencana kencan yang spesifik (tempat, waktu, dan aktivitas) dalam bahasa Indonesia yang santai tapi romantis. Jangan terlalu panjang, maksimal 3 paragraf.

            INSTRUKSI OUTPUT (WAJIB DIIKUTI):
            - Gunakan HTML untuk memformat output, bold kata-kata penting seperti judul aktivitas, tempat, dan waktu.
            - Gunakan poin-poin untuk setiap aktivitas kencan
            - Setiap poin HARUS dipisahkan dengan baris kosong (Enter)
            - Gunakan emoji secukupnya (❤️✨☕🌙)
            - Gunakan gaya bahasa santai, romantis, dan hangat
            - Maksimal 5 poin
            - Jangan lebih dari 3 paragraf

            FORMAT OUTPUT (WAJIB):

            Title Plan

            1. Judul aktivitas
            Deskripsi singkat (tempat, waktu, dan suasana).

            2. Judul aktivitas
            Deskripsi singkat.

            3. Judul aktivitas  
            Deskripsi singkat.`
        })

        return response.text
    } catch (error) {
        console.error("Error generating date plan:", error)
        throw error
    }
}

module.exports = {
    generateDatePlan
}