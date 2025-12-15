@Configuration
@EnableWebSocket
public class WebSocketConfig implements WebSocketConfigurer {

  private final AudioHandler audioHandler;

  public WebSocketConfig(AudioHandler audioHandler) {
    this.audioHandler = audioHandler;
  }

  @Override
  public void registerWebSocketHandlers(WebSocketHandlerRegistry registry) {
    registry.addHandler(audioHandler, "/ws/audio")
            .setAllowedOrigins("*");
  }
}
