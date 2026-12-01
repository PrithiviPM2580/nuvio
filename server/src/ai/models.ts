export interface ChatModel {
	id: string;
	name: string;
	description: string;
}

export const chatModels: ChatModel[] = [
	{
		id: "baidu/ernie-5.5-flash-preview:free",
		name: "Baidu Ernie 5.5",
		description:
			"A powerful language model developed by Baidu, known for its advanced natural language understanding capabilities.",
	},
	{
		id: "liquid/lfm-3-1.7b:free",
		name: "Liquid LFM 3.1.7B",
		description:
			"A state-of-the-art language model developed by Liquid, designed for a wide range of natural language processing tasks.",
	},
	{
		id: "particle-ai/particle-1:free",
		name: "Particle AI ",
		description:
			"A versatile language model developed by Particle AI, optimized for various conversational and text generation applications.",
	},
	{
		id: "recursive/flint-v1.0:free",
		name: "Recursive Flint ",
		description:
			"A cutting-edge language model developed by Recursive, known for its efficiency and performance in natural language understanding.",
	},
	{
		id: "nvidia/nemotron-3.5-super-vl:free",
		name: "NVIDIA Nemotron 3.5 Super VL",
		description:
			"A high-performance language model developed by NVIDIA, designed for advanced natural language processing and understanding tasks.",
	},
	{
		id: "nvidia/nemotron-3.5-lightning:free",
		name: "NVIDIA Nemotron 3.5 Lightning",
		description:
			"A lightweight version of NVIDIA's Nemotron 3.5 model, optimized for faster inference while maintaining strong natural language understanding capabilities.",
	},
	{
		id: "nvidia/nemotron-3-ultra-550b-a55b:free",
		name: "NVIDIA Nemotron 3 Ultra",
		description:
			"An ultra-large language model developed by NVIDIA, designed for complex natural language processing tasks and high-level understanding.",
	},
	{
		id: "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",
		name: "NVIDIA Nemotron 3 Nano",
		description:
			"A specialized version of NVIDIA's Nemotron 3 model, focused on reasoning and inference tasks in natural language processing.",
	},
	{
		id: "google/gemma-4-26b-a4b-it:free",
		name: "Google Gemma 4 26B IT",
		description:
			"A powerful language model developed by Google, designed for advanced natural language understanding and generation tasks.",
	},
	{
		id: "google/gemma-4-31b-it:free",
		name: "Google Gemma 4 31B IT",
		description:
			"A high-capacity language model developed by Google, optimized for complex natural language processing and understanding applications.",
	},
];

export const DEFAULT_CHAT_MODEL = chatModels[6]?.id;

export const MODEL_OPTIONS = chatModels.map((m) => ({
	value: m.id,
	label: m.name,
}));
