import { inngest } from "./client";

export const helloWorld = inngest.createFunction(
  { id: "hello-world" },
  { event: "test/hello.world" },
  async ({ event, step }) => {
    // imagine this is a download step
    await step.sleep("wait-a-moment", "30s");

    //Imagine this is a processing step
    await step.sleep("processing", "45s");

    // Final step: return a message
    await step.sleep("final-step", "15s");
    return { message: `Hello ${event.data.email}!` };
  }
);
