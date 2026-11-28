const { TuyaContext } = require("@tuya/tuya-connector-nodejs");
require("dotenv").config();

const tuya = new TuyaContext({
  baseUrl: process.env.TUYA_API_ENDPOINT,
  accessKey: process.env.TUYA_ACCESS_ID,
  secretKey: process.env.TUYA_ACCESS_SECRET,
});

async function testarConexao() {
  try {
    const resposta = await tuya.device.detail({
      device_id: "teste",
    });

    console.log("Resposta da Tuya:", resposta);
  } catch (erro) {
    console.log("Erro:", erro.message);
  }
}

testarConexao();