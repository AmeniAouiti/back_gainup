import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class GeminiService {
    private readonly apiKey = process.env.GEMINI_API_KEY;
    private readonly apiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';
    private readonly logger = new Logger(GeminiService.name);

    constructor() {
        if (!this.apiKey) {
            this.logger.error('GEMINI_API_KEY environment variable is not set.');
            throw new Error('GEMINI_API_KEY environment variable is not set.');
        }
    }

    async generateContent(prompt: string): Promise<string> {
        try {
            this.logger.debug(`Using API Key: ${this.apiKey}`);
            this.logger.debug(`API URL: ${this.apiUrl}`);

            const response = await axios.post(
                `${this.apiUrl}?key=${this.apiKey}`,
                {
                    contents: [{ parts: [{ text: prompt }] }],
                },
                {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                },
            );

            this.logger.debug(`Response: ${JSON.stringify(response.data)}`);
            return response.data.candidates[0].content.parts[0].text;
        } catch (error) {
            this.logger.error('Failed to generate content', error);
            if (error.response) {
                this.logger.error(`Response data: ${JSON.stringify(error.response.data)}`);
                this.logger.error(`Response status: ${error.response.status}`);
                this.logger.error(`Response headers: ${JSON.stringify(error.response.headers)}`);
            }
            throw new Error('Failed to generate content');
        }
    }

    async generateUserWorkoutPlan(userPreferences: any): Promise<any> {
        const prompt = `Generate a workout plan in JSON format for a user whose goal is to "${userPreferences.goal}" over ${userPreferences.totalDays} days. The workout plan should be returned as an array of objects, each representing a day of the week. Each day object must include the keys: day (string), exercises (array of exercise objects). Each exercise object must include the keys: name (string), description (string), imageUrl (string), duration (integer representing time in seconds), and calories (integer).`;

        const rawResponse = await this.generateContent(prompt);

        this.logger.debug(`Raw Response: ${rawResponse}`);

        // Remove Markdown formatting and additional text
        const startIndex = rawResponse.indexOf('```json\n') + 8;
        const endIndex = rawResponse.lastIndexOf('\n```');
        const jsonString = rawResponse.substring(startIndex, endIndex).trim();

        let workoutPlan;
        try {
            workoutPlan = JSON.parse(jsonString);
        } catch (error) {
            this.logger.error('Failed to parse workout plan JSON', error);
            throw new Error('Failed to parse workout plan JSON');
        }

        return workoutPlan;
    }

    async generateUserDietPlan(userPreferences: any): Promise<any> {
        const prompt = `Generate a diet plan in JSON format for a user whose goal is to "${userPreferences.goal}" over ${userPreferences.totalDays} days. The diet plan should be returned as an array of objects, each representing a day of the week. Each day object must include the keys: day (string), meals (array of meal objects). Each meal object must include the keys: name (string), description (string), imageUrl (string), and calories (integer).`;

        const rawResponse = await this.generateContent(prompt);

        this.logger.debug(`Raw Response: ${rawResponse}`);

        // Remove Markdown formatting and additional text
        const startIndex = rawResponse.indexOf('```json\n') + 8;
        const endIndex = rawResponse.lastIndexOf('\n```');
        const jsonString = rawResponse.substring(startIndex, endIndex).trim();

        let dietPlan;
        try {
            dietPlan = JSON.parse(jsonString);
        } catch (error) {
            this.logger.error('Failed to parse diet plan JSON', error);
            throw new Error('Failed to parse diet plan JSON');
        }

        return dietPlan;
    }
}
