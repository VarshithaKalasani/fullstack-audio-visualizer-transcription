@Component
public class AudioHandler extends BinaryWebSocketHandler {

  private final StreamingService service;

  public AudioHandler(StreamingService service) {
    this.service = service;
  }

  @Override
  public void afterConnectionEstablished(WebSocketSession session) {
    service.start(session);
  }

  @Override
  protected void handleBinaryMessage(WebSocketSession session, BinaryMessage message) {
    service.handleAudio(message.getPayload().array());
  }
}
