// helpers/geminiAi.js
const { GoogleGenAI } = require("@google/genai")

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_AI_API_KEY
})

async function generateDatePlan(senderProfile, receiverProfile) {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `
            Rancanglah rencana kencan romantis untuk dua orang berdasarkan profil berikut:
            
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
            `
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