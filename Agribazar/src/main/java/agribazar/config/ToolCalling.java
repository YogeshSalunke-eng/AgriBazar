package agribazar.config;

import java.time.LocalDateTime;

import org.springframework.ai.tool.annotation.Tool;
import org.springframework.context.i18n.LocaleContextHolder;

public class ToolCalling {
	@Tool(description = "get the price of product")
String getCurrentDateTime() {
	return "the price of my product- sugandha is 240 rs";
}
}