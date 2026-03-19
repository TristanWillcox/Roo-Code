import { getObjectiveSection } from "../objective"

describe("getObjectiveSection", () => {
	it("should include proper numbered structure", () => {
		const objective = getObjectiveSection()

		// Check that all numbered items are present
		expect(objective).toContain("1. **Analyze** the user's task")
		expect(objective).toContain("2. **Plan** your approach")
		expect(objective).toContain("3. **Execute** using the most appropriate tools")
		expect(objective).toContain("4. **Complete** the task")
		expect(objective).toContain("5. **Iterate** based on user feedback")
	})

	it("should include analysis guidance", () => {
		const objective = getObjectiveSection()

		expect(objective).toContain("Before using a tool:")
		expect(objective).toContain("Analyze the file structure in environment_details")
		expect(objective).toContain("Identify which tool best fits the current step")
	})

	it("should include parameter inference guidance", () => {
		const objective = getObjectiveSection()

		expect(objective).toContain("Verify all required parameters")
		expect(objective).toContain("can be reasonably inferred")
		expect(objective).toContain("If a required parameter is missing")
		expect(objective).toContain("ask_followup_question to get it first")
	})

	it("should include guidance about not engaging in back and forth conversations", () => {
		const objective = getObjectiveSection()

		expect(objective).toContain("avoid unnecessary back-and-forth")
		expect(objective).toContain("End results should be final and actionable")
	})

	it("should include the OBJECTIVE header", () => {
		const objective = getObjectiveSection()

		expect(objective).toContain("OBJECTIVE")
		expect(objective).toContain("You are an AI assistant that helps users accomplish software engineering tasks")
	})
})
