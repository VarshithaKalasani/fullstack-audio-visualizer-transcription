@Service
public class StreamingService {

  private WebSocketSession client;
  private int counter = 0;
  private final String[] words = {
    "This", "is", "a", "real-time", "streaming", "transcription", "demo"
  };

  public void start(WebSocketSession session) {
    this.client = session;
    counter = 0;
  }

  public void handleAudio(byte[] audio) {
    if (client == null || !client.isOpen()) return;

    if (counter < words.length) {
      try {
        client.sendMessage(new TextMessage(words[counter++]));
      } catch (Exception ignored) {}
    }
  }
}
