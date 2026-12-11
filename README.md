# Janela Segura

Janela automática que **fecha sozinha quando começa a chover**. Um sensor de chuva avisa o Arduino, que aciona dois servo motores para fechar a janela. Pelo aplicativo dá para acompanhar o estado da janela e abrir ou fechar de qualquer lugar.

Projeto de TCC do curso técnico em Informática.

🌐 **Site:** https://janelasegura.vercel.app
🎬 **Vídeo de demonstração:** [midia/demonstracao.mp4](midia/demonstracao.mp4)
📱 **APK do aplicativo (Android):** [apk/JanelaSegura.apk](apk/JanelaSegura.apk)

## Como funciona

1. O sensor de chuva, ligado ao **Arduino UNO**, detecta água.
2. O UNO gira os dois servos e fecha a janela.
3. O **ESP32** conversa com o UNO pela serial e publica o estado da janela via **MQTT**.
4. O **aplicativo** recebe o estado em tempo real e envia comandos de abrir e fechar pelo mesmo broker MQTT.

## Estrutura do repositório

```
site/         Landing page (HTML, CSS e JavaScript puro, sem build)
aplicativo/   App Android em Kotlin (projeto do Android Studio)
arduino/
  uno/        Código do Arduino UNO (sensor de chuva e servos)
  esp32/      Código do ESP32 (Wi-Fi e MQTT)
apk/          APK pronto para instalar no Android
midia/        Vídeo de demonstração
```

## Site

Landing page de divulgação do produto, com benefícios, planos, perguntas frequentes e um chatbot feito com Chatbase.

Para abrir localmente, basta abrir `site/index.html` no navegador, ou servir a pasta:

```bash
npx serve site
```

O deploy é feito na [Vercel](https://vercel.com). O arquivo `vercel.json` já aponta para a pasta `site/`, então basta importar o repositório, sem configurar nada.

## Aplicativo

Abra a pasta `aplicativo/` no Android Studio. O app usa MQTT (HiveMQ) para receber o estado da janela e enviar comandos, Firebase para login e histórico, e tem as telas de início, histórico e código.

## Arduino

- `arduino/uno/uno.ino`: lê o sensor de chuva e controla os dois servos.
- `arduino/esp32/esp32.ino`: conecta no Wi-Fi e no broker MQTT (`test.mosquitto.org`) e faz a ponte com o UNO. Troque o nome e a senha do Wi-Fi antes de gravar.

Bibliotecas: `Servo` (UNO), `WiFi` e `PubSubClient` (ESP32).

## Tecnologias

Arduino UNO · ESP32 · sensor de chuva · servo motores · MQTT · Kotlin (Android) · Firebase · HTML, CSS e JavaScript · Chatbase

## Autoria

Maria Julia Siqueira Felix, Vinicius Donato, Yasmin Kashimura e Rebeca Corrêa.

💼 [LinkedIn da Maria Julia](https://www.linkedin.com/in/maria-julia-felix-694875332/)
