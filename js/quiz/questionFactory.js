import {
    Question,
    SingleChoiceQuestion,
    MultiChoiceQuestion,
    MatchQuestion,
    BuilderQuestion,
    ScenarioQuestion,
    HotspotQuestion,
    VisualChoiceQuestion
    
} from './querstion.js';


export class QuestionFactory {

    static create(data) {

        const questionClasses = {
            'single-choice': SingleChoiceQuestion,
            'multi-choice': MultiChoiceQuestion,
            'match': MatchQuestion,
            'builder': BuilderQuestion,
            'scenario': ScenarioQuestion,
            'hotspot': HotspotQuestion,
            'visual-choice': VisualChoiceQuestion

        };

        const QuestionClass = questionClasses[data.type];

        if (!QuestionClass) {
            console.warn(
                `Неизвестный тип вопроса: ${data.type}`
            );

            return new Question(data);
        }

        return new QuestionClass(data);
    }

    static createMany(questionsData) {
        return questionsData.map(data => this.create(data));
    }
    
}