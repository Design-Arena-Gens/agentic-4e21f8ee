import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Clock, BookOpen, Award, ChevronRight, RotateCcw } from 'lucide-react';
import './App.css'

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  subject: string;
}

const questions: Question[] = [
  {
    id: 1,
    question: "What is the SI unit of force?",
    options: ["Joule", "Newton", "Watt", "Pascal"],
    correctAnswer: 1,
    subject: "Physics"
  },
  {
    id: 2,
    question: "The acceleration due to gravity on Earth is approximately:",
    options: ["9.8 m/s²", "10.8 m/s²", "8.8 m/s²", "11.8 m/s²"],
    correctAnswer: 0,
    subject: "Physics"
  },
  {
    id: 3,
    question: "Which law states that for every action, there is an equal and opposite reaction?",
    options: ["First Law of Motion", "Second Law of Motion", "Third Law of Motion", "Law of Gravitation"],
    correctAnswer: 2,
    subject: "Physics"
  },
  {
    id: 4,
    question: "The speed of light in vacuum is approximately:",
    options: ["3 × 10⁸ m/s", "3 × 10⁶ m/s", "3 × 10⁷ m/s", "3 × 10⁹ m/s"],
    correctAnswer: 0,
    subject: "Physics"
  },
  {
    id: 5,
    question: "What is the formula for kinetic energy?",
    options: ["mgh", "½mv²", "mv", "F × d"],
    correctAnswer: 1,
    subject: "Physics"
  },
  {
    id: 6,
    question: "The unit of electric current is:",
    options: ["Volt", "Ampere", "Ohm", "Coulomb"],
    correctAnswer: 1,
    subject: "Physics"
  },
  {
    id: 7,
    question: "Which of the following is a vector quantity?",
    options: ["Speed", "Distance", "Velocity", "Time"],
    correctAnswer: 2,
    subject: "Physics"
  },
  {
    id: 8,
    question: "The phenomenon of bending of light around corners is called:",
    options: ["Reflection", "Refraction", "Diffraction", "Dispersion"],
    correctAnswer: 2,
    subject: "Physics"
  },
  {
    id: 9,
    question: "What is the SI unit of power?",
    options: ["Joule", "Newton", "Watt", "Pascal"],
    correctAnswer: 2,
    subject: "Physics"
  },
  {
    id: 10,
    question: "The resistance of a conductor is directly proportional to:",
    options: ["Its length", "Its area", "Its volume", "Its mass"],
    correctAnswer: 0,
    subject: "Physics"
  },
  {
    id: 11,
    question: "What type of lens is used to correct myopia?",
    options: ["Convex lens", "Concave lens", "Bifocal lens", "Cylindrical lens"],
    correctAnswer: 1,
    subject: "Physics"
  },
  {
    id: 12,
    question: "The SI unit of frequency is:",
    options: ["Hertz", "Decibel", "Watt", "Joule"],
    correctAnswer: 0,
    subject: "Physics"
  },
  {
    id: 13,
    question: "What is the work done when force is perpendicular to displacement?",
    options: ["Maximum", "Minimum", "Zero", "Negative"],
    correctAnswer: 2,
    subject: "Physics"
  },
  {
    id: 14,
    question: "The principle of conservation of energy states that energy can be:",
    options: ["Created only", "Destroyed only", "Neither created nor destroyed", "Both created and destroyed"],
    correctAnswer: 2,
    subject: "Physics"
  },
  {
    id: 15,
    question: "What is the dimensional formula of momentum?",
    options: ["[MLT⁻¹]", "[MLT⁻²]", "[ML²T⁻¹]", "[ML²T⁻²]"],
    correctAnswer: 0,
    subject: "Physics"
  },
  {
    id: 16,
    question: "The refractive index of a medium is the ratio of:",
    options: ["Speed of light in vacuum to speed in medium", "Speed in medium to speed in vacuum", "Wavelength in vacuum to wavelength in medium", "Frequency in vacuum to frequency in medium"],
    correctAnswer: 0,
    subject: "Physics"
  },
  {
    id: 17,
    question: "Which of the following is NOT a fundamental force in nature?",
    options: ["Gravitational force", "Electromagnetic force", "Frictional force", "Strong nuclear force"],
    correctAnswer: 2,
    subject: "Physics"
  },
  {
    id: 18,
    question: "The time period of a simple pendulum depends on:",
    options: ["Mass of bob", "Length of string", "Amplitude", "Material of bob"],
    correctAnswer: 1,
    subject: "Physics"
  },
  {
    id: 19,
    question: "What is the escape velocity from Earth's surface?",
    options: ["9.8 km/s", "11.2 km/s", "7.9 km/s", "15.0 km/s"],
    correctAnswer: 1,
    subject: "Physics"
  },
  {
    id: 20,
    question: "The phenomenon of splitting of white light into its constituent colors is called:",
    options: ["Reflection", "Refraction", "Dispersion", "Diffraction"],
    correctAnswer: 2,
    subject: "Physics"
  },

  {
    id: 21,
    question: "What is the atomic number of Carbon?",
    options: ["4", "6", "8", "12"],
    correctAnswer: 1,
    subject: "Chemistry"
  },
  {
    id: 22,
    question: "Which gas is known as laughing gas?",
    options: ["Nitrogen dioxide", "Nitrous oxide", "Nitric oxide", "Nitrogen"],
    correctAnswer: 1,
    subject: "Chemistry"
  },
  {
    id: 23,
    question: "The pH value of pure water is:",
    options: ["5", "7", "9", "11"],
    correctAnswer: 1,
    subject: "Chemistry"
  },
  {
    id: 24,
    question: "What is the chemical formula of common salt?",
    options: ["NaCl", "KCl", "CaCl₂", "MgCl₂"],
    correctAnswer: 0,
    subject: "Chemistry"
  },
  {
    id: 25,
    question: "Which element has the highest electronegativity?",
    options: ["Oxygen", "Fluorine", "Chlorine", "Nitrogen"],
    correctAnswer: 1,
    subject: "Chemistry"
  },
  {
    id: 26,
    question: "The process of converting a solid directly into gas is called:",
    options: ["Evaporation", "Condensation", "Sublimation", "Deposition"],
    correctAnswer: 2,
    subject: "Chemistry"
  },
  {
    id: 27,
    question: "What is the molecular formula of glucose?",
    options: ["C₆H₁₂O₆", "C₁₂H₂₂O₁₁", "C₆H₁₀O₅", "C₅H₁₀O₅"],
    correctAnswer: 0,
    subject: "Chemistry"
  },
  {
    id: 28,
    question: "Which of the following is a noble gas?",
    options: ["Nitrogen", "Oxygen", "Argon", "Hydrogen"],
    correctAnswer: 2,
    subject: "Chemistry"
  },
  {
    id: 29,
    question: "The number of electrons in a neutral atom is equal to:",
    options: ["Mass number", "Atomic number", "Neutron number", "Proton number + Neutron number"],
    correctAnswer: 1,
    subject: "Chemistry"
  },
  {
    id: 30,
    question: "What is the valency of Nitrogen?",
    options: ["2", "3", "4", "5"],
    correctAnswer: 1,
    subject: "Chemistry"
  },
  {
    id: 31,
    question: "Which acid is present in vinegar?",
    options: ["Citric acid", "Acetic acid", "Tartaric acid", "Oxalic acid"],
    correctAnswer: 1,
    subject: "Chemistry"
  },
  {
    id: 32,
    question: "The chemical symbol for Gold is:",
    options: ["Go", "Gd", "Au", "Ag"],
    correctAnswer: 2,
    subject: "Chemistry"
  },
  {
    id: 33,
    question: "What is the most abundant element in Earth's crust?",
    options: ["Silicon", "Oxygen", "Aluminum", "Iron"],
    correctAnswer: 1,
    subject: "Chemistry"
  },
  {
    id: 34,
    question: "The process of rusting of iron is an example of:",
    options: ["Reduction", "Oxidation", "Neutralization", "Decomposition"],
    correctAnswer: 1,
    subject: "Chemistry"
  },
  {
    id: 35,
    question: "What is Avogadro's number?",
    options: ["6.022 × 10²³", "6.022 × 10²²", "6.022 × 10²⁴", "6.022 × 10²¹"],
    correctAnswer: 0,
    subject: "Chemistry"
  },
  {
    id: 36,
    question: "Which of the following is an alkali metal?",
    options: ["Magnesium", "Calcium", "Sodium", "Aluminum"],
    correctAnswer: 2,
    subject: "Chemistry"
  },
  {
    id: 37,
    question: "The functional group present in alcohols is:",
    options: ["-COOH", "-CHO", "-OH", "-NH₂"],
    correctAnswer: 2,
    subject: "Chemistry"
  },
  {
    id: 38,
    question: "What is the chemical formula of ammonia?",
    options: ["NH₃", "NH₄", "N₂H₄", "NH₂"],
    correctAnswer: 0,
    subject: "Chemistry"
  },
  {
    id: 39,
    question: "The hardest natural substance is:",
    options: ["Graphite", "Diamond", "Quartz", "Corundum"],
    correctAnswer: 1,
    subject: "Chemistry"
  },
  {
    id: 40,
    question: "Which gas is produced when acids react with metals?",
    options: ["Oxygen", "Nitrogen", "Hydrogen", "Carbon dioxide"],
    correctAnswer: 2,
    subject: "Chemistry"
  },

  {
    id: 41,
    question: "What is the value of π (pi) approximately?",
    options: ["3.14", "2.71", "1.41", "1.73"],
    correctAnswer: 0,
    subject: "Mathematics"
  },
  {
    id: 42,
    question: "The sum of angles in a triangle is:",
    options: ["90°", "180°", "270°", "360°"],
    correctAnswer: 1,
    subject: "Mathematics"
  },
  {
    id: 43,
    question: "What is the derivative of x² with respect to x?",
    options: ["x", "2x", "x²", "2x²"],
    correctAnswer: 1,
    subject: "Mathematics"
  },
  {
    id: 44,
    question: "The quadratic formula is used to solve equations of the form:",
    options: ["ax + b = 0", "ax² + bx + c = 0", "ax³ + bx² + cx + d = 0", "ax + by = c"],
    correctAnswer: 1,
    subject: "Mathematics"
  },
  {
    id: 45,
    question: "What is the value of sin(90°)?",
    options: ["0", "1", "√2/2", "√3/2"],
    correctAnswer: 1,
    subject: "Mathematics"
  },
  {
    id: 46,
    question: "The area of a circle with radius r is:",
    options: ["2πr", "πr²", "πr", "2πr²"],
    correctAnswer: 1,
    subject: "Mathematics"
  },
  {
    id: 47,
    question: "What is the slope of a line parallel to the x-axis?",
    options: ["0", "1", "∞", "Undefined"],
    correctAnswer: 0,
    subject: "Mathematics"
  },
  {
    id: 48,
    question: "The integral of 1/x with respect to x is:",
    options: ["x²/2", "ln|x| + C", "1/x² + C", "e^x + C"],
    correctAnswer: 1,
    subject: "Mathematics"
  },
  {
    id: 49,
    question: "What is the value of log₁₀(100)?",
    options: ["1", "2", "10", "100"],
    correctAnswer: 1,
    subject: "Mathematics"
  },
  {
    id: 50,
    question: "The Pythagorean theorem states that in a right triangle:",
    options: ["a + b = c", "a² + b² = c²", "a × b = c", "a/b = c"],
    correctAnswer: 1,
    subject: "Mathematics"
  },
  {
    id: 51,
    question: "What is the determinant of a 2×2 identity matrix?",
    options: ["0", "1", "2", "4"],
    correctAnswer: 1,
    subject: "Mathematics"
  },
  {
    id: 52,
    question: "The number of diagonals in a hexagon is:",
    options: ["6", "9", "12", "15"],
    correctAnswer: 1,
    subject: "Mathematics"
  },
  {
    id: 53,
    question: "What is the value of cos(0°)?",
    options: ["0", "1", "-1", "√2/2"],
    correctAnswer: 1,
    subject: "Mathematics"
  },
  {
    id: 54,
    question: "The sum of first n natural numbers is given by:",
    options: ["n(n+1)", "n(n+1)/2", "n²", "2n"],
    correctAnswer: 1,
    subject: "Mathematics"
  },
  {
    id: 55,
    question: "What is the value of e (Euler's number) approximately?",
    options: ["2.71", "3.14", "1.41", "1.73"],
    correctAnswer: 0,
    subject: "Mathematics"
  },
  {
    id: 56,
    question: "The probability of an impossible event is:",
    options: ["0", "0.5", "1", "Undefined"],
    correctAnswer: 0,
    subject: "Mathematics"
  },
  {
    id: 57,
    question: "What is the median of the set {1, 3, 5, 7, 9}?",
    options: ["3", "5", "7", "9"],
    correctAnswer: 1,
    subject: "Mathematics"
  },
  {
    id: 58,
    question: "The volume of a cube with side length a is:",
    options: ["a²", "a³", "6a²", "4a³"],
    correctAnswer: 1,
    subject: "Mathematics"
  },
  {
    id: 59,
    question: "What is the value of tan(45°)?",
    options: ["0", "1", "√3", "1/√3"],
    correctAnswer: 1,
    subject: "Mathematics"
  },
  {
    id: 60,
    question: "The number of permutations of n distinct objects is:",
    options: ["n", "n²", "n!", "2ⁿ"],
    correctAnswer: 2,
    subject: "Mathematics"
  }
];

type Screen = 'welcome' | 'subject-selection' | 'exam' | 'results';

function App() {
  const [screen, setScreen] = useState<Screen>('welcome');
  const [selectedSubject, setSelectedSubject] = useState<string>('');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: number }>({});
  const [timeLeft, setTimeLeft] = useState(1800); // 30 minutes in seconds
  const [examStarted, setExamStarted] = useState(false);
  const [filteredQuestions, setFilteredQuestions] = useState<Question[]>([]);

  useEffect(() => {
    if (examStarted && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleSubmitExam();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [examStarted, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSubjectSelect = (subject: string) => {
    setSelectedSubject(subject);
    const filtered = questions.filter(q => q.subject === subject);
    setFilteredQuestions(filtered);
    setScreen('exam');
    setExamStarted(true);
  };

  const handleAnswerSelect = (questionId: number, answerIndex: number) => {
    setAnswers({ ...answers, [questionId]: answerIndex });
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < filteredQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmitExam = () => {
    setExamStarted(false);
    setScreen('results');
  };

  const calculateScore = () => {
    let correct = 0;
    filteredQuestions.forEach((question) => {
      if (answers[question.id] === question.correctAnswer) {
        correct++;
      }
    });
    return correct;
  };

  const handleRestart = () => {
    setScreen('welcome');
    setSelectedSubject('');
    setCurrentQuestionIndex(0);
    setAnswers({});
    setTimeLeft(1800);
    setExamStarted(false);
    setFilteredQuestions([]);
  };

  const currentQuestion = filteredQuestions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / filteredQuestions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {screen === 'welcome' && (
        <div className="flex items-center justify-center min-h-screen p-4">
          <Card className="w-full max-w-2xl shadow-2xl">
            <CardHeader className="text-center space-y-4">
              <div className="flex justify-center">
                <div className="bg-indigo-600 p-4 rounded-full">
                  <BookOpen className="w-12 h-12 text-white" />
                </div>
              </div>
              <CardTitle className="text-4xl font-bold text-gray-800">
                PCM Exam Portal
              </CardTitle>
              <CardDescription className="text-lg text-gray-600">
                Test your knowledge in Physics, Chemistry, and Mathematics
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                <h3 className="font-semibold text-lg mb-3 text-gray-800">Exam Instructions:</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Each subject contains 20 multiple-choice questions</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Total time allotted: 30 minutes per subject</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Each correct answer carries 1 mark</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>No negative marking for incorrect answers</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>You can navigate between questions during the exam</span>
                  </li>
                </ul>
              </div>
              <Button
                onClick={() => setScreen('subject-selection')}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-lg py-6"
              >
                Start Exam
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {screen === 'subject-selection' && (
        <div className="flex items-center justify-center min-h-screen p-4">
          <Card className="w-full max-w-2xl shadow-2xl">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-bold text-gray-800">
                Select Your Subject
              </CardTitle>
              <CardDescription className="text-lg text-gray-600">
                Choose one subject to begin your exam
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button
                onClick={() => handleSubjectSelect('Physics')}
                className="w-full bg-blue-600 hover:bg-blue-700 text-lg py-8 flex items-center justify-between"
              >
                <span className="flex items-center">
                  <BookOpen className="mr-3 w-6 h-6" />
                  Physics
                </span>
                <span className="text-sm opacity-90">20 Questions</span>
              </Button>
              <Button
                onClick={() => handleSubjectSelect('Chemistry')}
                className="w-full bg-green-600 hover:bg-green-700 text-lg py-8 flex items-center justify-between"
              >
                <span className="flex items-center">
                  <BookOpen className="mr-3 w-6 h-6" />
                  Chemistry
                </span>
                <span className="text-sm opacity-90">20 Questions</span>
              </Button>
              <Button
                onClick={() => handleSubjectSelect('Mathematics')}
                className="w-full bg-purple-600 hover:bg-purple-700 text-lg py-8 flex items-center justify-between"
              >
                <span className="flex items-center">
                  <BookOpen className="mr-3 w-6 h-6" />
                  Mathematics
                </span>
                <span className="text-sm opacity-90">20 Questions</span>
              </Button>
              <Button
                onClick={() => setScreen('welcome')}
                variant="outline"
                className="w-full mt-4"
              >
                Back
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {screen === 'exam' && currentQuestion && (
        <div className="min-h-screen p-4 py-8">
          <div className="max-w-4xl mx-auto space-y-6">
            <Card className="shadow-lg">
              <CardHeader className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="text-2xl">{selectedSubject} Exam</CardTitle>
                    <CardDescription className="text-indigo-100 mt-1">
                      Question {currentQuestionIndex + 1} of {filteredQuestions.length}
                    </CardDescription>
                  </div>
                  <div className="flex items-center bg-white text-indigo-600 px-4 py-2 rounded-lg font-semibold">
                    <Clock className="w-5 h-5 mr-2" />
                    {formatTime(timeLeft)}
                  </div>
                </div>
                <Progress value={progress} className="mt-4 bg-indigo-400" />
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-6">
                  <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                    <h3 className="text-xl font-semibold text-gray-800 mb-4">
                      {currentQuestion.question}
                    </h3>
                    <RadioGroup
                      value={answers[currentQuestion.id]?.toString()}
                      onValueChange={(value) =>
                        handleAnswerSelect(currentQuestion.id, parseInt(value))
                      }
                    >
                      <div className="space-y-3">
                        {currentQuestion.options.map((option, index) => (
                          <div
                            key={index}
                            className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer ${
                              answers[currentQuestion.id] === index
                                ? 'border-indigo-600 bg-indigo-50'
                                : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50'
                            }`}
                          >
                            <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                            <Label
                              htmlFor={`option-${index}`}
                              className="flex-1 cursor-pointer text-base"
                            >
                              {option}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </RadioGroup>
                  </div>

                  <div className="flex justify-between items-center pt-4">
                    <Button
                      onClick={handlePreviousQuestion}
                      disabled={currentQuestionIndex === 0}
                      variant="outline"
                      className="px-6"
                    >
                      Previous
                    </Button>
                    <div className="text-sm text-gray-600">
                      Answered: {Object.keys(answers).length} / {filteredQuestions.length}
                    </div>
                    {currentQuestionIndex < filteredQuestions.length - 1 ? (
                      <Button onClick={handleNextQuestion} className="px-6 bg-indigo-600 hover:bg-indigo-700">
                        Next
                      </Button>
                    ) : (
                      <Button
                        onClick={handleSubmitExam}
                        className="px-6 bg-green-600 hover:bg-green-700"
                      >
                        Submit Exam
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg">Question Navigator</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-10 gap-2">
                  {filteredQuestions.map((q, index) => (
                    <button
                      key={q.id}
                      onClick={() => setCurrentQuestionIndex(index)}
                      className={`w-10 h-10 rounded-lg font-semibold transition-all ${
                        index === currentQuestionIndex
                          ? 'bg-indigo-600 text-white'
                          : answers[q.id] !== undefined
                          ? 'bg-green-500 text-white'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      {index + 1}
                    </button>
                  ))}
                </div>
                <div className="flex gap-4 mt-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-indigo-600 rounded"></div>
                    <span>Current</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-green-500 rounded"></div>
                    <span>Answered</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-gray-200 rounded"></div>
                    <span>Not Answered</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {screen === 'results' && (
        <div className="flex items-center justify-center min-h-screen p-4">
          <Card className="w-full max-w-2xl shadow-2xl">
            <CardHeader className="text-center space-y-4">
              <div className="flex justify-center">
                <div className="bg-green-600 p-4 rounded-full">
                  <Award className="w-12 h-12 text-white" />
                </div>
              </div>
              <CardTitle className="text-4xl font-bold text-gray-800">
                Exam Completed!
              </CardTitle>
              <CardDescription className="text-lg text-gray-600">
                Here are your results for {selectedSubject}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-gradient-to-r from-green-50 to-blue-50 p-8 rounded-lg border-2 border-green-200">
                <div className="text-center space-y-4">
                  <div>
                    <p className="text-gray-600 text-lg mb-2">Your Score</p>
                    <p className="text-6xl font-bold text-green-600">
                      {calculateScore()}/{filteredQuestions.length}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-gray-300">
                    <p className="text-gray-600 text-lg mb-2">Percentage</p>
                    <p className="text-4xl font-bold text-indigo-600">
                      {((calculateScore() / filteredQuestions.length) * 100).toFixed(1)}%
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                  <p className="text-sm text-gray-600 mb-1">Correct</p>
                  <p className="text-2xl font-bold text-green-600">{calculateScore()}</p>
                </div>
                <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                  <p className="text-sm text-gray-600 mb-1">Incorrect</p>
                  <p className="text-2xl font-bold text-red-600">
                    {Object.keys(answers).length - calculateScore()}
                  </p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <p className="text-sm text-gray-600 mb-1">Unattempted</p>
                  <p className="text-2xl font-bold text-gray-600">
                    {filteredQuestions.length - Object.keys(answers).length}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <Button
                  onClick={handleRestart}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-lg py-6"
                >
                  <RotateCcw className="mr-2 w-5 h-5" />
                  Take Another Exam
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

export default App
