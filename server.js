

// import express from 'express';
// import cors from 'cors';
// import dotenv from 'dotenv';
// import { OpenAI } from 'openai';
// import DOMPurify from 'isomorphic-dompurify';
// import rateLimit from 'express-rate-limit';
// import Anthropic from '@anthropic-ai/sdk';

// dotenv.config();

// if (!process.env.GROQ_API_KEY) {
//   console.error('❌ GROQ_API_KEY not set in environment');
//   process.exit(1);
// }

// const app = express();
// app.use(cors());
// app.use(express.json());

// const limiter = rateLimit({
//   windowMs: 60 * 1000,
//   max: 20,
//   message: { error: 'Too many requests, please slow down' }
// });
// app.use('/api/', limiter);

// const groq = new OpenAI({
//   apiKey: process.env.GROQ_API_KEY,
//   baseURL: "https://api.groq.com/openai/v1",
// });

// const anthropic = process.env.ANTHROPIC_API_KEY 
//   ? new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
//   : null;

// // ============================================================================
// // COMPONENT SCHEMA WITH DEFAULTS
// // ============================================================================

// const COMPONENT_DEFAULTS = {
//   button: {
//     variant: 'primary',
//     size: 'md',
//     label: 'Button'
//   },
//   input: {
//     variant: 'default',
//     size: 'md',
//     type: 'text',
//     placeholder: 'Enter text...'
//   },
//   card: {
//     variant: 'elevated',
//     padding: 'md',
//     title: 'Card Title'
//   },
//   table: {
//     variant: 'default',
//     headers: ['Column 1', 'Column 2', 'Column 3'],
//     data: [
//       ['Row 1 Col 1', 'Row 1 Col 2', 'Row 1 Col 3'],
//       ['Row 2 Col 1', 'Row 2 Col 2', 'Row 2 Col 3'],
//       ['Row 3 Col 1', 'Row 3 Col 2', 'Row 3 Col 3']
//     ]
//   },
//   modal: {
//     size: 'md',
//     title: 'Modal Title'
//   },
//   sidebar: {
//     variant: 'default',
//     items: [
//       { label: 'Home', href: '#' },
//       { label: 'Settings', href: '#' },
//       { label: 'Profile', href: '#' }
//     ]
//   },
//   navbar: {
//     variant: 'default',
//     title: 'App Name',
//     items: [
//       { label: 'Home', href: '#' },
//       { label: 'About', href: '#' }
//     ]
//   },
//   chart: {
//     type: 'bar',
//     size: 'md',
//     title: 'Chart Title',
//     data: [
//       { label: 'Jan', value: 30 },
//       { label: 'Feb', value: 45 },
//       { label: 'Mar', value: 60 },
//       { label: 'Apr', value: 50 },
//       { label: 'May', value: 70 }
//     ]
//   }
// };

// const COMPONENT_SCHEMA = {
//   button: {
//     variants: ['primary', 'secondary', 'danger', 'success', 'outline'],
//     sizes: ['sm', 'md', 'lg'],
//     allowedProps: ['label', 'variant', 'size', 'disabled', 'fullWidth'],
//     canContainChildren: false
//   },
//   card: {
//     variants: ['default', 'elevated', 'outlined', 'filled'],
//     padding: ['none', 'sm', 'md', 'lg'],
//     allowedProps: ['title', 'subtitle', 'variant', 'padding'],
//     canContainChildren: true
//   },
//   input: {
//     variants: ['default', 'filled', 'error'],
//     sizes: ['sm', 'md', 'lg'],
//     types: ['text', 'email', 'password', 'number'],
//     allowedProps: ['placeholder', 'variant', 'size', 'type', 'label', 'error', 'disabled'],
//     canContainChildren: false
//   },
//   table: {
//     variants: ['default', 'striped', 'bordered'],
//     allowedProps: ['headers', 'data', 'variant', 'hoverable'],
//     canContainChildren: false
//   },
//   modal: {
//     sizes: ['sm', 'md', 'lg', 'xl'],
//     allowedProps: ['title', 'size'],
//     canContainChildren: true
//   },
//   sidebar: {
//     variants: ['default', 'light', 'compact'],
//     allowedProps: ['variant', 'items', 'isOpen'],
//     canContainChildren: false
//   },
//   navbar: {
//     variants: ['default', 'dark', 'transparent'],
//     allowedProps: ['variant', 'title', 'items', 'logo'],
//     canContainChildren: false
//   },
//   chart: {
//     types: ['bar', 'line', 'pie', 'area'],
//     sizes: ['sm', 'md', 'lg', 'xl'],
//     allowedProps: ['type', 'data', 'size', 'title', 'xLabel', 'yLabel'],
//     canContainChildren: false
//   }
// };

// // ============================================================================
// // 1️⃣ PLANNER AGENT - INTERPRETS USER INTENT
// // ============================================================================

// const PLANNER_SYSTEM_PROMPT = `You are the PLANNER agent in a 3-agent UI generation system.

// YOUR ROLE:
// - Interpret user intent from natural language
// - Choose layout structure (flat or nested)
// - Select components from the fixed set
// - Output a structured plan in JSON

// FIXED COMPONENT SET (ONLY THESE ALLOWED):
// - button, input, card, table, modal, sidebar, navbar, chart

// INTERPRETATION RULES:
// - "create X" or "add X" → Include component X
// - "create X and Y" → Include both components
// - "remove X" or "delete X" → Remove component X
// - "X and Y" → Multiple components in one command
// - "button <label>" → Button with custom label
// - "at top" / "at bottom" → Position keywords
// - "above/below the X" → Relative positioning

// EXAMPLES:
// User: "create a button send"
// Plan: {action: "add", components: ["button"], customizations: {button: {label: "Send"}}}

// User: "create input and chart"
// Plan: {action: "add", components: ["input", "chart"]}

// User: "remove button and table"
// Plan: {action: "remove", components: ["button", "table"]}

// OUTPUT FORMAT (JSON only, no markdown):
// {
//   "action": "add" | "remove",
//   "components": ["component1", "component2"],
//   "position": "start" | "end" | "relative",
//   "relativePosition": {"type": "before|after|inside", "target": "componentName"},
//   "customizations": {
//     "button": {"label": "Send", "variant": "primary"},
//     "input": {"type": "email"}
//   },
//   "reasoning": "Brief explanation of interpretation"
// }`;

// async function plannerAgent(userMessage, currentTree = []) {
//   console.log("\n========================================");
//   console.log("1️⃣ PLANNER AGENT STARTED");
//   console.log("========================================");
//   console.log("User message:", userMessage);
//   console.log("Current tree length:", currentTree.length);
  
//   const userPrompt = `Current UI state: ${currentTree.length} components
// ${currentTree.length > 0 ? `Existing components: ${currentTree.map(c => c.component).join(', ')}` : 'Empty UI'}

// User request: "${userMessage}"

// Analyze this request and create a plan. Remember:
// - Use ONLY the 8 fixed components
// - Detect if user wants to add, remove, or modify
// - Extract custom labels for buttons
// - Identify position keywords (top, bottom, above, below)
// - Support multiple components in one command (e.g., "input and chart")

// Output ONLY valid JSON with the plan structure.`;

//   console.log("\n--- PLANNER PROMPT ---");
//   console.log("SYSTEM:", PLANNER_SYSTEM_PROMPT.substring(0, 200) + "...");
//   console.log("USER:", userPrompt.substring(0, 200) + "...");

//   const response = await groq.chat.completions.create({
//     model: "llama-3.3-70b-versatile",
//     messages: [
//       { role: "system", content: PLANNER_SYSTEM_PROMPT },
//       { role: "user", content: userPrompt }
//     ],
//     temperature: 0.3,
//     max_tokens: 1000,
//   });

//   const content = response.choices[0].message.content.trim();
  
//   let jsonContent = content;
//   if (content.includes('```json')) {
//     jsonContent = content.split('```json')[1].split('```')[0].trim();
//   } else if (content.includes('```')) {
//     jsonContent = content.split('```')[1].split('```')[0].trim();
//   }

//   const plan = JSON.parse(jsonContent);
//   console.log("\n✅ PLANNER OUTPUT:", JSON.stringify(plan, null, 2));
  
//   return plan;
// }

// // ============================================================================
// // 2️⃣ GENERATOR AGENT - CONVERTS PLAN TO COMPONENT TREE
// // ============================================================================

// const GENERATOR_SYSTEM_PROMPT = `You are the GENERATOR agent in a 3-agent UI generation system.

// YOUR ROLE:
// - Convert the planner's plan into a component tree
// - Use ONLY the allowed components with their exact schemas
// - Preserve ALL existing components when adding
// - Generate proper IDs for each component

// COMPONENT DEFAULTS:
// - button: {variant: "primary", size: "md", label: "Button"}
// - input: {variant: "default", size: "md", type: "text", placeholder: "Enter text..."}
// - card: {variant: "elevated", padding: "md", title: "Card Title"}
// - table: {variant: "default", headers: ["Column 1", "Column 2", "Column 3"], data: [3 rows]}
// - modal: {size: "md", title: "Modal Title"}
// - sidebar: {variant: "default", items: [{label: "Home"}, {label: "Settings"}]}
// - navbar: {variant: "default", title: "App Name", items: [{label: "Home"}]}
// - chart: {type: "bar", size: "md", title: "Chart Title", data: [{label:"Jan",value:30}...]}

// CRITICAL RULES:
// 1. When adding: PRESERVE all existing components + add new ones
// 2. Use defaults unless plan specifies customizations
// 3. Generate IDs: "componentType-N" where N is count + 1
// 4. NO custom CSS or Tailwind classes
// 5. Component names must be lowercase

// OUTPUT: Pure JSON array of components. No markdown, no explanations.`;

// async function generatorAgent(plan, currentTree = []) {
//   console.log("\n========================================");
//   console.log("2️⃣ GENERATOR AGENT STARTED");
//   console.log("========================================");
//   console.log("Plan:", JSON.stringify(plan, null, 2));
//   console.log("Current tree length:", currentTree.length);
  
//   const isAdding = plan.action === 'add' || plan.action === 'create';
//   const isRemoving = plan.action === 'remove' || plan.action === 'delete';
  
//   let userPrompt = '';
  
//   if (isAdding) {
//     userPrompt = `TASK: Add new components to existing UI

// EXISTING UI (${currentTree.length} components) - MUST PRESERVE ALL:
// ${JSON.stringify(currentTree, null, 2)}

// PLAN TO EXECUTE:
// ${JSON.stringify(plan, null, 2)}

// INSTRUCTIONS:
// 1. Start with the existing array of ${currentTree.length} components (copy them EXACTLY)
// 2. Add the new components specified in the plan
// 3. Apply any customizations from the plan
// 4. Generate new IDs for new components only
// 5. Return the COMPLETE array (existing + new)

// Example:
// Existing: [{"id":"input-1","component":"input","props":{...}}]
// Plan: Add button with label "Send"
// Output: [
//   {"id":"input-1","component":"input","props":{...}},
//   {"id":"button-1","component":"button","props":{"variant":"primary","size":"md","label":"Send"}}
// ]

// Generate the complete component tree as a JSON array.`;
//   } else if (isRemoving) {
//     userPrompt = `TASK: Remove components from existing UI

// EXISTING UI (${currentTree.length} components):
// ${JSON.stringify(currentTree, null, 2)}

// PLAN TO EXECUTE:
// ${JSON.stringify(plan, null, 2)}

// INSTRUCTIONS:
// 1. Start with the existing array
// 2. Remove the LAST instance of each component type specified in plan.components
// 3. Return the updated array

// Example:
// Existing: [input-1, button-1, chart-1, button-2]
// Plan: Remove ["button", "chart"]
// Output: [input-1, button-1]  (removed chart-1 and button-2)

// Generate the updated component tree as a JSON array.`;
//   }
  
//   console.log("\n--- GENERATOR PROMPT ---");
//   console.log("SYSTEM:", GENERATOR_SYSTEM_PROMPT.substring(0, 200) + "...");
//   console.log("USER:", userPrompt.substring(0, 300) + "...");

//   const response = await groq.chat.completions.create({
//     model: "llama-3.3-70b-versatile",
//     messages: [
//       { role: "system", content: GENERATOR_SYSTEM_PROMPT },
//       { role: "user", content: userPrompt }
//     ],
//     temperature: 0.1,
//     max_tokens: 4000,
//   });

//   let content = response.choices[0].message.content.trim();
  
//   if (content.includes('```json')) {
//     content = content.split('```json')[1].split('```')[0].trim();
//   } else if (content.includes('```')) {
//     content = content.split('```')[1].split('```')[0].trim();
//   }

//   let generated = JSON.parse(content);
  
//   // SAFETY CHECK: Ensure preservation for add operations
//   if (isAdding && currentTree.length > 0) {
//     const existingIds = currentTree.map(c => c.id);
//     const generatedIds = generated.map(c => c.id);
//     const missingIds = existingIds.filter(id => !generatedIds.includes(id));
    
//     if (missingIds.length > 0) {
//       console.warn("⚠️ Generator missed components, manually merging...");
//       generated = [...currentTree, ...generated.filter(c => !existingIds.includes(c.id))];
//     }
//   }
  
//   console.log("\n✅ GENERATOR OUTPUT:", generated.length, "components");
//   console.log(JSON.stringify(generated, null, 2));
  
//   return generated;
// }

// // ============================================================================
// // 3️⃣ EXPLAINER AGENT - EXPLAINS DECISIONS IN PLAIN ENGLISH
// // ============================================================================

// const EXPLAINER_SYSTEM_PROMPT = `You are the EXPLAINER agent in a 3-agent UI generation system.

// YOUR ROLE:
// - Explain UI decisions in plain, conversational English
// - Reference specific component choices
// - Describe the layout structure
// - Mention what was preserved, added, or removed

// STYLE:
// - Conversational and friendly
// - 2-3 concise sentences
// - Mention specific components by name
// - Explain the "why" behind decisions

// AVOID:
// - Technical jargon
// - Overly detailed descriptions
// - Mentioning IDs or internal structure

// EXAMPLES:
// Good: "Created an input field for user entry and a bar chart to visualize data. Both components use default styling for a clean, professional look."

// Bad: "Generated component tree with input-1 having props {variant: 'default', size: 'md'} and chart-1 with type 'bar'."`;

// async function explainerAgent(plan, beforeTree, afterTree, userIntent) {
//   console.log("\n========================================");
//   console.log("3️⃣ EXPLAINER AGENT STARTED");
//   console.log("========================================");
  
//   const userPrompt = `USER REQUEST: "${userIntent}"

// PLAN EXECUTED:
// ${JSON.stringify(plan, null, 2)}

// BEFORE: ${beforeTree.length} components ${beforeTree.length > 0 ? `(${beforeTree.map(c => c.component).join(', ')})` : '(empty)'}
// AFTER: ${afterTree.length} components ${afterTree.length > 0 ? `(${afterTree.map(c => c.component).join(', ')})` : '(empty)'}

// Explain what was done in 2-3 friendly sentences. Mention:
// - What components were added/removed
// - Why the choices make sense
// - What was preserved (if adding to existing UI)
// - Total component count`;

//   console.log("\n--- EXPLAINER PROMPT ---");
//   console.log("SYSTEM:", EXPLAINER_SYSTEM_PROMPT.substring(0, 200) + "...");
//   console.log("USER:", userPrompt.substring(0, 200) + "...");

//   // Try Claude first if available
//   if (anthropic) {
//     try {
//       const response = await anthropic.messages.create({
//         model: 'claude-sonnet-4-20250514',
//         max_tokens: 500,
//         system: EXPLAINER_SYSTEM_PROMPT,
//         messages: [{ role: 'user', content: userPrompt }]
//       });
      
//       const explanation = response.content[0].text.trim();
//       console.log("\n✅ EXPLAINER OUTPUT (Claude):", explanation);
//       return explanation;
//     } catch (error) {
//       console.warn("⚠️ Claude failed, using Groq fallback");
//     }
//   }
  
//   // Groq fallback
//   const response = await groq.chat.completions.create({
//     model: "llama-3.3-70b-versatile",
//     messages: [
//       { role: "system", content: EXPLAINER_SYSTEM_PROMPT },
//       { role: "user", content: userPrompt }
//     ],
//     temperature: 0.7,
//     max_tokens: 500,
//   });

//   const explanation = response.choices[0].message.content.trim();
//   console.log("\n✅ EXPLAINER OUTPUT (Groq):", explanation);
//   return explanation;
// }

// // ============================================================================
// // VALIDATION
// // ============================================================================

// function validateComponentTree(tree) {
//   const errors = [];
//   const MAX_COMPONENTS = 25;
//   let componentCount = 0;

//   function validateNode(node, path = 'root') {
//     componentCount++;

//     if (!node || !node.component) {
//       errors.push(`Invalid node at ${path}: missing component`);
//       return;
//     }

//     const componentName = node.component.toLowerCase();
//     const schema = COMPONENT_SCHEMA[componentName];
    
//     if (!schema) {
//       errors.push(`Unknown component at ${path}: ${node.component}`);
//       return;
//     }

//     if (node.children && node.children.length > 0) {
//       if (!schema.canContainChildren) {
//         errors.push(`Component ${componentName} at ${path} cannot have children`);
//       }
//       node.children.forEach((child, i) => {
//         validateNode(child, `${path}.children[${i}]`);
//       });
//     }
//   }

//   if (!Array.isArray(tree)) {
//     errors.push('Component tree must be an array');
//     return { valid: false, errors };
//   }

//   tree.forEach((node, i) => validateNode(node, `tree[${i}]`));

//   if (componentCount > MAX_COMPONENTS) {
//     errors.push(`Too many components (${componentCount}). Maximum: ${MAX_COMPONENTS}`);
//   }

//   return {
//     valid: errors.length === 0,
//     errors,
//     componentCount
//   };
// }

// // ============================================================================
// // MAIN API ENDPOINT - 3-AGENT PIPELINE
// // ============================================================================

// app.post("/api/generate", async (req, res) => {
//   try {
//     const { message, currentTree = [] } = req.body;
    
//     if (!message) {
//       return res.status(400).json({ error: "Message is required" });
//     }

//     const sanitizedMessage = DOMPurify.sanitize(message.substring(0, 500));
    
//     console.log("\n");
//     console.log("╔════════════════════════════════════════╗");
//     console.log("║   🚀 3-AGENT PIPELINE STARTED          ║");
//     console.log("╚════════════════════════════════════════╝");
//     console.log("User:", sanitizedMessage);
//     console.log("Current state:", currentTree.length, "components");
    
//     const beforeTree = currentTree;
    
//     // STAGE 1: PLANNER
//     const plan = await plannerAgent(sanitizedMessage, currentTree);
    
//     // STAGE 2: GENERATOR
//     const afterTree = await generatorAgent(plan, currentTree);
    
//     // STAGE 3: EXPLAINER
//     const explanation = await explainerAgent(plan, beforeTree, afterTree, sanitizedMessage);
    
//     // Validate
//     const validation = validateComponentTree(afterTree);
//     if (!validation.valid) {
//       console.error("❌ Validation failed:", validation.errors);
//       return res.status(400).json({ 
//         error: "Generated components failed validation",
//         details: validation.errors
//       });
//     }
    
//     console.log("\n╔════════════════════════════════════════╗");
//     console.log("║   ✅ PIPELINE COMPLETE                 ║");
//     console.log("╚════════════════════════════════════════╝");
//     console.log("Result:", afterTree.length, "components");
//     console.log("\n");
    
//     res.json({ 
//       componentTree: afterTree,
//       explanation,
//       plan,
//       metadata: {
//         componentCount: afterTree.length,
//         action: plan.action,
//         components: plan.components,
//         agentPipeline: ['planner', 'generator', 'explainer']
//       }
//     });

//   } catch (error) {
//     console.error("❌ Pipeline error:", error);
//     res.status(500).json({ error: error.message });
//   }
// });

// app.get("/api/health", (req, res) => {
//   res.json({ 
//     status: "healthy",
//     mode: "3-agent-pipeline",
//     agents: {
//       planner: "Interprets user intent",
//       generator: "Builds component tree",
//       explainer: "Explains decisions"
//     },
//     components: Object.keys(COMPONENT_SCHEMA),
//     timestamp: new Date().toISOString()
//   });
// });

// app.get("/api/schema", (req, res) => {
//   res.json({ 
//     schema: COMPONENT_SCHEMA,
//     defaults: COMPONENT_DEFAULTS
//   });
// });

// const PORT = process.env.PORT || 4000;
// app.listen(PORT, () => {
//   console.log(`\n╔════════════════════════════════════════════════╗`);
//   console.log(`║   🚀 3-AGENT UI GENERATOR                      ║`);
//   console.log(`╚════════════════════════════════════════════════╝`);
//   console.log(`📍 Server: http://localhost:${PORT}`);
//   console.log(`\n🤖 Agent Pipeline:`);
//   console.log(`   1️⃣ Planner   → Interprets user intent`);
//   console.log(`   2️⃣ Generator → Builds component tree`);
//   console.log(`   3️⃣ Explainer → Explains decisions`);
//   console.log(`\n📦 Components: ${Object.keys(COMPONENT_SCHEMA).join(', ')}`);
//   console.log(`✅ Prompt separation: Visible in code`);
//   console.log(`✅ Multi-component support: Enabled`);
//   console.log(`✅ 100% reliable preservation\n`);
// });

// export default app;



import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { OpenAI } from 'openai';
import DOMPurify from 'isomorphic-dompurify';
import rateLimit from 'express-rate-limit';
import Anthropic from '@anthropic-ai/sdk';

dotenv.config();

if (!process.env.GROQ_API_KEY) {
  console.error('❌ GROQ_API_KEY not set in environment');
  process.exit(1);
}

const app = express();
app.use(cors());
app.use(express.json());

const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 50,
  message: { error: 'Too many requests, please slow down' }
});
app.use('/api/', limiter);

const groq = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

const anthropic = process.env.ANTHROPIC_API_KEY 
  ? new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
  : null;

// ============================================================================
// FIXED COMPONENT LIBRARY - DETERMINISTIC SYSTEM
// ============================================================================

const COMPONENT_DEFAULTS = {
  button: {
    variant: 'primary',
    size: 'md',
    label: 'Button'
  },
  input: {
    variant: 'default',
    size: 'md',
    type: 'text',
    placeholder: 'Enter text...'
  },
  card: {
    variant: 'elevated',
    padding: 'md',
    title: 'Card Title'
  },
  table: {
    variant: 'default',
    headers: ['Column 1', 'Column 2', 'Column 3'],
    data: [
      ['Row 1 Col 1', 'Row 1 Col 2', 'Row 1 Col 3'],
      ['Row 2 Col 1', 'Row 2 Col 2', 'Row 2 Col 3'],
      ['Row 3 Col 1', 'Row 3 Col 2', 'Row 3 Col 3']
    ]
  },
  modal: {
    size: 'md',
    title: 'Modal Title'
  },
  sidebar: {
    variant: 'default',
    items: [
      { label: 'Home', href: '#' },
      { label: 'Settings', href: '#' },
      { label: 'Profile', href: '#' }
    ]
  },
  navbar: {
    variant: 'default',
    title: 'App Name',
    items: [
      { label: 'Home', href: '#' },
      { label: 'About', href: '#' }
    ]
  },
  chart: {
    type: 'bar',
    size: 'md',
    title: 'Chart Title',
    xLabel: 'Month',
    yLabel: 'Value',
    data: [
      { label: 'Jan', value: 30 },
      { label: 'Feb', value: 45 },
      { label: 'Mar', value: 60 },
      { label: 'Apr', value: 50 },
      { label: 'May', value: 70 }
    ]
  }
};

const COMPONENT_SCHEMA = {
  button: {
    variants: ['primary', 'secondary', 'danger', 'success', 'outline'],
    sizes: ['sm', 'md', 'lg'],
    allowedProps: ['label', 'variant', 'size', 'disabled', 'fullWidth'],
    canContainChildren: false
  },
  card: {
    variants: ['default', 'elevated', 'outlined', 'filled'],
    padding: ['none', 'sm', 'md', 'lg'],
    allowedProps: ['title', 'subtitle', 'variant', 'padding'],
    canContainChildren: true
  },
  input: {
    variants: ['default', 'filled', 'error'],
    sizes: ['sm', 'md', 'lg'],
    types: ['text', 'email', 'password', 'number'],
    allowedProps: ['placeholder', 'variant', 'size', 'type', 'label', 'error', 'disabled'],
    canContainChildren: false
  },
  table: {
    variants: ['default', 'striped', 'bordered'],
    allowedProps: ['headers', 'data', 'variant', 'hoverable'],
    canContainChildren: false
  },
  modal: {
    sizes: ['sm', 'md', 'lg', 'xl'],
    allowedProps: ['title', 'size'],
    canContainChildren: true
  },
  sidebar: {
    variants: ['default', 'light', 'compact'],
    allowedProps: ['variant', 'items', 'isOpen'],
    canContainChildren: false
  },
  navbar: {
    variants: ['default', 'dark', 'transparent'],
    allowedProps: ['variant', 'title', 'items', 'logo'],
    canContainChildren: false
  },
  chart: {
    types: ['bar', 'line', 'pie', 'area'],
    sizes: ['sm', 'md', 'lg', 'xl'],
    allowedProps: ['type', 'data', 'size', 'title', 'xLabel', 'yLabel'],
    canContainChildren: false
  }
};

// ============================================================================
// AGENT 1: PLANNER - HARD-CODED PROMPT TEMPLATE
// ============================================================================

const PLANNER_SYSTEM_PROMPT = `You are the PLANNER agent in a deterministic UI generation system.

YOUR MISSION:
- Interpret natural language UI intent
- Choose appropriate layout structure
- Select components from the FIXED component library ONLY
- Output a structured plan in JSON format

FIXED COMPONENT LIBRARY (NO OTHER COMPONENTS ALLOWED):
- button: Variants (primary, secondary, danger, success, outline), Sizes (sm, md, lg)
- input: Variants (default, filled, error), Sizes (sm, md, lg), Types (text, email, password, number)
- card: Variants (default, elevated, outlined, filled), Padding (none, sm, md, lg) - CAN contain children
- table: Variants (default, striped, bordered)
- modal: Sizes (sm, md, lg, xl) - CAN contain children
- sidebar: Variants (default, light, compact)
- navbar: Variants (default, dark, transparent)
- chart: Types (bar, line, pie, area), Sizes (sm, md, lg, xl)

INTERPRETATION RULES:
1. "create X" or "add X" → Include component X
2. "create X and Y" → Include multiple components
3. "remove X" or "delete X" → Remove component X
4. "button <label>" → Button with custom label (e.g., "button send" = label "Send")
5. "at top/bottom" → Position at start/end
6. "above/below X" → Relative positioning
7. "make more minimal" → Use simpler variants (elevated→default, primary→outline)
8. "add settings modal" → Add modal component

CRITICAL CONSTRAINTS:
- NO new components can be created
- NO custom CSS or Tailwind allowed
- ONLY use exact variants/sizes from the schema
- When modifying, preserve existing structure unless explicitly changing

OUTPUT FORMAT (JSON only, no markdown):
{
  "action": "add" | "remove" | "modify",
  "components": ["component1", "component2"],
  "position": "start" | "end" | "relative",
  "relativePosition": {"type": "before|after|inside", "target": "componentName"},
  "customizations": {
    "button": {"label": "Send", "variant": "primary"},
    "card": {"variant": "default", "padding": "md"}
  },
  "reasoning": "Brief explanation of why these choices were made"
}

EXAMPLES:
User: "create a button send"
→ {action: "add", components: ["button"], customizations: {button: {label: "Send"}}}

User: "create input and chart"
→ {action: "add", components: ["input", "chart"]}

User: "make this more minimal and add a settings modal"
→ {action: "modify", components: ["modal"], customizations: {card: {variant: "default"}, modal: {title: "Settings"}}}

Output ONLY valid JSON.`;

async function plannerAgent(userMessage, currentTree = []) {
  console.log("\n╔════════════════════════════════════════╗");
  console.log("║  1️⃣  PLANNER AGENT                     ║");
  console.log("╚════════════════════════════════════════╝");
  console.log("📝 User message:", userMessage);
  console.log("📊 Current tree:", currentTree.length, "components");
  
  const userPrompt = `CURRENT UI STATE:
- Components: ${currentTree.length}
${currentTree.length > 0 ? `- Existing: ${currentTree.map(c => `${c.component} (${c.id})`).join(', ')}` : '- Empty UI (starting fresh)'}

USER REQUEST:
"${userMessage}"

TASK:
Analyze this request and create a detailed plan.
- Detect action: add, remove, or modify
- Select components from the 8 fixed components ONLY
- Extract custom labels, variants, positions
- Support multiple components in one command
- For modifications: preserve what's not mentioned

Output ONLY valid JSON following the specified format.`;

  console.log("\n📋 PLANNER PROMPT:");
  console.log("└─ SYSTEM:", PLANNER_SYSTEM_PROMPT.substring(0, 150) + "...");
  console.log("└─ USER:", userPrompt.substring(0, 150) + "...");

  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      { role: "system", content: PLANNER_SYSTEM_PROMPT },
      { role: "user", content: userPrompt }
    ],
    temperature: 0.3,
    max_tokens: 1200,
  });

  let content = response.choices[0].message.content.trim();
  
  if (content.includes('```json')) {
    content = content.split('```json')[1].split('```')[0].trim();
  } else if (content.includes('```')) {
    content = content.split('```')[1].split('```')[0].trim();
  }

  const plan = JSON.parse(content);
  console.log("\n✅ PLANNER OUTPUT:");
  console.log(JSON.stringify(plan, null, 2));
  
  return plan;
}

// ============================================================================
// AGENT 2: GENERATOR - HARD-CODED PROMPT TEMPLATE
// ============================================================================

const GENERATOR_SYSTEM_PROMPT = `You are the GENERATOR agent in a deterministic UI generation system.

YOUR MISSION:
- Convert the planner's structured plan into a valid component tree
- Use ONLY the exact component schemas provided
- Preserve ALL existing components when adding (CRITICAL)
- Generate valid IDs for each component
- Apply customizations from the plan

COMPONENT SCHEMAS (EXACT PROPS REQUIRED):

BUTTON:
{
  "id": "button-N",
  "component": "button",
  "props": {
    "variant": "primary|secondary|danger|success|outline",
    "size": "sm|md|lg",
    "label": "string"
  }
}

INPUT:
{
  "id": "input-N",
  "component": "input",
  "props": {
    "variant": "default|filled|error",
    "size": "sm|md|lg",
    "type": "text|email|password|number",
    "placeholder": "string"
  }
}

CARD (can have children):
{
  "id": "card-N",
  "component": "card",
  "props": {
    "variant": "default|elevated|outlined|filled",
    "padding": "none|sm|md|lg",
    "title": "string"
  },
  "children": []
}

TABLE:
{
  "id": "table-N",
  "component": "table",
  "props": {
    "variant": "default|striped|bordered",
    "headers": ["Col 1", "Col 2", "Col 3"],
    "data": [["R1C1", "R1C2", "R1C3"], ["R2C1", "R2C2", "R2C3"]]
  }
}

MODAL (can have children):
{
  "id": "modal-N",
  "component": "modal",
  "props": {
    "size": "sm|md|lg|xl",
    "title": "string"
  },
  "children": []
}

SIDEBAR:
{
  "id": "sidebar-N",
  "component": "sidebar",
  "props": {
    "variant": "default|light|compact",
    "items": [{"label": "Home", "href": "#"}]
  }
}

NAVBAR:
{
  "id": "navbar-N",
  "component": "navbar",
  "props": {
    "variant": "default|dark|transparent",
    "title": "string",
    "items": [{"label": "Home", "href": "#"}]
  }
}

CHART:
{
  "id": "chart-N",
  "component": "chart",
  "props": {
    "type": "bar|line|pie|area",
    "size": "sm|md|lg|xl",
    "title": "string",
    "data": [{"label": "Jan", "value": 30}]
  }
}

CRITICAL RULES:
1. When adding: Start with existing array, append new components
2. When removing: Filter out last instance of each specified type
3. When modifying: Update props of existing components, preserve IDs
4. Use defaults from COMPONENT_DEFAULTS for unspecified props
5. Generate IDs: "componentType-N" where N increments
6. NO custom CSS, className, or style props
7. Component names MUST be lowercase

OUTPUT: Pure JSON array. NO markdown, NO explanations, NO extra text.`;

async function generatorAgent(plan, currentTree = []) {
  console.log("\n╔════════════════════════════════════════╗");
  console.log("║  2️⃣  GENERATOR AGENT                   ║");
  console.log("╚════════════════════════════════════════╝");
  console.log("📋 Plan:", JSON.stringify(plan, null, 2).substring(0, 200) + "...");
  console.log("📊 Current tree:", currentTree.length, "components");
  
  const isAdding = plan.action === 'add';
  const isRemoving = plan.action === 'remove';
  const isModifying = plan.action === 'modify';
  
  let userPrompt = '';
  
  if (isAdding) {
    userPrompt = `TASK: ADD components to existing UI

EXISTING UI (${currentTree.length} components) - PRESERVE ALL:
${JSON.stringify(currentTree, null, 2)}

PLAN TO EXECUTE:
${JSON.stringify(plan, null, 2)}

STEP-BY-STEP INSTRUCTIONS:
1. Copy the existing ${currentTree.length} components EXACTLY as they are
2. For each component in plan.components, create a new component
3. Apply customizations from plan.customizations
4. Use COMPONENT_DEFAULTS for unspecified props
5. Generate new IDs (count existing of same type, increment)
6. Append new components to the array
7. Return COMPLETE array (existing + new)

EXAMPLE:
Existing: [{"id":"input-1","component":"input","props":{"variant":"default","size":"md","type":"text","placeholder":"Enter text..."}}]
Plan: {components:["button"], customizations:{button:{label:"Send"}}}
Output: [
  {"id":"input-1","component":"input","props":{"variant":"default","size":"md","type":"text","placeholder":"Enter text..."}},
  {"id":"button-1","component":"button","props":{"variant":"primary","size":"md","label":"Send"}}
]

Generate the component tree as a JSON array.`;
  } else if (isRemoving) {
    userPrompt = `TASK: REMOVE components from existing UI

EXISTING UI (${currentTree.length} components):
${JSON.stringify(currentTree, null, 2)}

PLAN TO EXECUTE:
${JSON.stringify(plan, null, 2)}

INSTRUCTIONS:
1. Start with existing array
2. For each component type in plan.components:
   - Find LAST instance of that component type
   - Remove it from the array
3. Return the updated array

EXAMPLE:
Existing: [input-1, button-1, chart-1, button-2]
Plan: {components:["button","chart"]}
Output: [input-1, button-1] (removed chart-1 and button-2, the last of each type)

Generate the component tree as a JSON array.`;
  } else if (isModifying) {
    userPrompt = `TASK: MODIFY existing UI

EXISTING UI (${currentTree.length} components):
${JSON.stringify(currentTree, null, 2)}

PLAN TO EXECUTE:
${JSON.stringify(plan, null, 2)}

INSTRUCTIONS:
1. Start with existing array
2. For components mentioned in customizations:
   - Update their props (merge with existing)
   - Preserve their IDs
3. Add any new components specified
4. Return the updated array

Generate the component tree as a JSON array.`;
  }
  
  console.log("\n📋 GENERATOR PROMPT:");
  console.log("└─ SYSTEM:", GENERATOR_SYSTEM_PROMPT.substring(0, 150) + "...");
  console.log("└─ USER:", userPrompt.substring(0, 200) + "...");

  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      { role: "system", content: GENERATOR_SYSTEM_PROMPT },
      { role: "user", content: userPrompt }
    ],
    temperature: 0.1,
    max_tokens: 5000,
  });

  let content = response.choices[0].message.content.trim();
  
  if (content.includes('```json')) {
    content = content.split('```json')[1].split('```')[0].trim();
  } else if (content.includes('```')) {
    content = content.split('```')[1].split('```')[0].trim();
  }

  let generated = JSON.parse(content);
  
  // SAFETY CHECK: Ensure preservation
  if (isAdding && currentTree.length > 0) {
    const existingIds = new Set(currentTree.map(c => c.id));
    const generatedIds = new Set(generated.map(c => c.id));
    const missing = currentTree.filter(c => !generatedIds.has(c.id));
    
    if (missing.length > 0) {
      console.warn("⚠️  Safety check: Re-adding missing components");
      generated = [...currentTree, ...generated.filter(c => !existingIds.has(c.id))];
    }
  }
  
  console.log("\n✅ GENERATOR OUTPUT:", generated.length, "components");
  
  return generated;
}

// ============================================================================
// AGENT 3: EXPLAINER - HARD-CODED PROMPT TEMPLATE
// ============================================================================

const EXPLAINER_SYSTEM_PROMPT = `You are the EXPLAINER agent in a UI generation system.

YOUR MISSION:
- Explain UI decisions in clear, conversational English
- Reference specific components and their purpose
- Describe the layout structure and reasoning
- Mention what was preserved, added, removed, or modified

EXPLANATION STYLE:
- Conversational and friendly (2-4 sentences)
- Non-technical language
- Specific component names
- Explain the "why" behind decisions
- Mention preservation when modifying existing UI

AVOID:
- Technical jargon (no "JSON", "props", "IDs")
- Implementation details
- Overly verbose descriptions

GOOD EXAMPLES:
"Created an input field for user data entry and a bar chart to visualize metrics. Both components use default styling for a clean, professional appearance."

"Added a Send button to the existing UI. The button uses the primary variant for visual emphasis. All 3 existing components were preserved."

"Removed the chart and modal components as requested. The UI now contains 2 components: the original input field and button."

"Modified the UI to be more minimal by changing the card to a default variant. Added a settings modal for configuration options. The original 4 components remain intact."

BAD EXAMPLES:
"Generated component tree with input-1 props {variant:'default'} and chart-1 with JSON structure..."
"Modified the DOM structure by updating prop values in the component array..."

Output plain text only. NO JSON. NO markdown.`;

async function explainerAgent(plan, beforeTree, afterTree, userIntent) {
  console.log("\n╔════════════════════════════════════════╗");
  console.log("║  3️⃣  EXPLAINER AGENT                   ║");
  console.log("╚════════════════════════════════════════╝");
  
  const beforeComps = beforeTree.map(c => c.component).join(', ') || 'none';
  const afterComps = afterTree.map(c => c.component).join(', ') || 'none';
  
  const userPrompt = `USER REQUEST: "${userIntent}"

PLAN EXECUTED:
${JSON.stringify(plan, null, 2)}

BEFORE STATE:
- Count: ${beforeTree.length} components
- Components: ${beforeComps}

AFTER STATE:
- Count: ${afterTree.length} components
- Components: ${afterComps}

TASK:
Explain what was done in 2-4 friendly, conversational sentences.
Mention:
1. What action was taken (added/removed/modified)
2. Which specific components were affected
3. Why these choices make sense for the user's request
4. What was preserved (if modifying existing UI)
5. Final component count

Be specific but avoid technical jargon. Write for a non-technical user.`;

  console.log("\n📋 EXPLAINER PROMPT:");
  console.log("└─ SYSTEM:", EXPLAINER_SYSTEM_PROMPT.substring(0, 150) + "...");
  console.log("└─ USER:", userPrompt.substring(0, 150) + "...");

  // Try Claude first for better explanations
  if (anthropic) {
    try {
      const response = await anthropic.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 600,
        system: EXPLAINER_SYSTEM_PROMPT,
        messages: [{ role: 'user', content: userPrompt }]
      });
      
      const explanation = response.content[0].text.trim();
      console.log("\n✅ EXPLAINER OUTPUT (Claude):", explanation);
      return explanation;
    } catch (error) {
      console.warn("⚠️Claude unavailable, using Groq");
    }
  }
  
  // Groq fallback
  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      { role: "system", content: EXPLAINER_SYSTEM_PROMPT },
      { role: "user", content: userPrompt }
    ],
    temperature: 0.7,
    max_tokens: 600,
  });

  const explanation = response.choices[0].message.content.trim();
  console.log("\n✅ EXPLAINER OUTPUT (Groq):", explanation);
  
  return explanation;
}

// ============================================================================
// VALIDATION & SECURITY
// ============================================================================

function validateComponentTree(tree) {
  const errors = [];
  const MAX_COMPONENTS = 25;
  let componentCount = 0;

  function validateNode(node, path = 'root') {
    componentCount++;

    // Check structure
    if (!node || !node.component || !node.id) {
      errors.push(`Invalid node at ${path}: missing required fields`);
      return;
    }

    const componentName = node.component.toLowerCase();
    const schema = COMPONENT_SCHEMA[componentName];
    
    if (!schema) {
      errors.push(`Component whitelist violation at ${path}: ${node.component} is not allowed`);
      return;
    }

    // Validate props
    if (node.props) {
      // Check for prohibited props
      if (node.props.className || node.props.style) {
        errors.push(`Security violation at ${path}: custom CSS/className not allowed`);
      }

      // Validate variant/size
      if (node.props.variant && schema.variants && !schema.variants.includes(node.props.variant)) {
        errors.push(`Invalid variant at ${path}: '${node.props.variant}' not in allowed list`);
      }

      if (node.props.size && schema.sizes && !schema.sizes.includes(node.props.size)) {
        errors.push(`Invalid size at ${path}: '${node.props.size}' not in allowed list`);
      }

      // XSS protection
      for (const [key, value] of Object.entries(node.props)) {
        if (typeof value === 'string') {
          node.props[key] = DOMPurify.sanitize(value);
        }
      }
    }

    // Validate children
    if (node.children) {
      if (!schema.canContainChildren) {
        errors.push(`Structure violation at ${path}: ${componentName} cannot have children`);
      }
      node.children.forEach((child, i) => {
        validateNode(child, `${path}.children[${i}]`);
      });
    }
  }

  if (!Array.isArray(tree)) {
    return { valid: false, errors: ['Component tree must be an array'] };
  }

  tree.forEach((node, i) => validateNode(node, `tree[${i}]`));

  if (componentCount > MAX_COMPONENTS) {
    errors.push(`Too many components: ${componentCount}/${MAX_COMPONENTS}`);
  }

  return {
    valid: errors.length === 0,
    errors,
    componentCount
  };
}

function sanitizeInput(input) {
  const dangerous = [
    /ignore\s+previous/gi,
    /disregard/gi,
    /system:/gi,
    /jailbreak/gi,
    /<script>/gi,
  ];

  let sanitized = input;
  dangerous.forEach(pattern => {
    sanitized = sanitized.replace(pattern, '[FILTERED]');
  });

  return DOMPurify.sanitize(sanitized.substring(0, 500));
}

// ============================================================================
// MAIN API ENDPOINT - 3-AGENT PIPELINE
// ============================================================================

app.post("/api/generate", async (req, res) => {
  try {
    const { message, currentTree = [] } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const sanitizedMessage = sanitizeInput(message);
    
    console.log("\n");
    console.log("╔══════════════════════════════════════════════╗");
    console.log("║     🚀 3-AGENT PIPELINE STARTED              ║");
    console.log("╚══════════════════════════════════════════════╝");
    console.log("📝 User:", sanitizedMessage);
    console.log("📊 State:", currentTree.length, "components");
    
    const beforeTree = currentTree;
    
    // STAGE 1: PLANNER
    const plan = await plannerAgent(sanitizedMessage, currentTree);
    
    // STAGE 2: GENERATOR
    const afterTree = await generatorAgent(plan, currentTree);
    
    // STAGE 3: EXPLAINER
    const explanation = await explainerAgent(plan, beforeTree, afterTree, sanitizedMessage);
    
    // VALIDATION
    const validation = validateComponentTree(afterTree);
    if (!validation.valid) {
      console.error("\n❌ VALIDATION FAILED:", validation.errors);
      return res.status(400).json({ 
        error: "Generated components failed validation",
        details: validation.errors
      });
    }
    
    console.log("\n╔══════════════════════════════════════════════╗");
    console.log("║     ✅ PIPELINE COMPLETE                     ║");
    console.log("╚══════════════════════════════════════════════╝");
    console.log("📊 Result:", afterTree.length, "components");
    console.log("✅ Validation: PASSED");
    console.log("\n");
    
    res.json({ 
      componentTree: afterTree,
      explanation,
      plan,
      metadata: {
        componentCount: afterTree.length,
        action: plan.action,
        components: plan.components,
        agentPipeline: ['planner', 'generator', 'explainer'],
        validated: true
      }
    });

  } catch (error) {
    console.error("\n❌ PIPELINE ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/health", (req, res) => {
  res.json({ 
    status: "healthy",
    mode: "3-agent-deterministic-pipeline",
    agents: {
      planner: "Interprets user intent & selects components",
      generator: "Converts plan to component tree",
      explainer: "Explains decisions in plain English"
    },
    components: Object.keys(COMPONENT_SCHEMA),
    constraints: {
      maxComponents: 25,
      customCSSAllowed: false,
      newComponentsAllowed: false,
      deterministicRendering: true
    },
    timestamp: new Date().toISOString()
  });
});

app.get("/api/schema", (req, res) => {
  res.json({ 
    schema: COMPONENT_SCHEMA,
    defaults: COMPONENT_DEFAULTS
  });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log("\n╔═══════════════════════════════════════════════════════════╗");
  console.log("║          🚀 DETERMINISTIC UI GENERATOR                    ║");
  console.log("╚═══════════════════════════════════════════════════════════╝");
  console.log(`\n📍 Server: http://localhost:${PORT}`);
  console.log(`\n🤖 3-Agent Pipeline:`);
  console.log(`   1️⃣  Planner   → Interprets user intent & selects components`);
  console.log(`   2️⃣  Generator → Converts plan to valid component tree`);
  console.log(`   3️⃣  Explainer → Explains decisions in plain English`);
  console.log(`\n🔒 Deterministic Constraints:`);
  console.log(`   ✓ Fixed component library (8 components)`);
  console.log(`   ✓ Component whitelist enforcement`);
  console.log(`   ✓ No custom CSS/Tailwind allowed`);
  console.log(`   ✓ No new components creation`);
  console.log(`   ✓ Validation before rendering`);
  console.log(`   ✓ XSS protection enabled`);
  console.log(`\n📦 Components: ${Object.keys(COMPONENT_SCHEMA).join(', ')}`);
  console.log(`\n✅ System ready for deterministic UI generation\n`);
});

export default app;