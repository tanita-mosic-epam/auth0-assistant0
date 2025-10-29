import { createReactAgent, ToolNode } from '@langchain/langgraph/prebuilt';
import { ChatOpenAI } from '@langchain/openai';
import { InMemoryStore, MemorySaver } from '@langchain/langgraph';
import { GoogleCalendarCreateTool, GoogleCalendarViewTool } from '@langchain/community/tools/google_calendar';
import { Tool } from '@langchain/core/tools';

import { getAccessToken, withGoogleConnection } from './auth0-ai';
import { getCalendarEventsTool } from './tools/google-calender';

const date = new Date().toISOString();

const AGENT_SYSTEM_TEMPLATE = `You are a personal assistant named Assistant0. You are a helpful assistant that can manage calendars and schedule events. You have access to Google Calendar tools - use them to help with calendar-related tasks. Today is ${date}.`;

// Initialize the language model
const llm = new ChatOpenAI({
  modelName: 'gpt-4',  // Using a valid model name
  temperature: 0,
});

// Configure Google Calendar tools
const googleCalendarParams = {
  credentials: { accessToken: getAccessToken, calendarId: 'primary' },
  model: llm,
};

// Initialize only calendar-related tools
const tools = [
  withGoogleConnection(new GoogleCalendarCreateTool(googleCalendarParams)),
  withGoogleConnection(new GoogleCalendarViewTool(googleCalendarParams)),
  withGoogleConnection(getCalendarEventsTool),
] as Tool[];

/**
 * Use a prebuilt LangGraph agent with simplified configuration for local development.
 */
export const agent = createReactAgent({
  llm,
  tools: new ToolNode(tools),
  prompt: AGENT_SYSTEM_TEMPLATE,
  store: new InMemoryStore(),
  checkpointer: new MemorySaver(),
});
