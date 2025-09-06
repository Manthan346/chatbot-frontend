import React, { useState } from 'react'
import { useApp } from '../App'
import { useNavigate } from 'react-router-dom'

const SelfCare = () => {
  const { user } = useApp()
  const navigate = useNavigate()
  const [selectedActivity, setSelectedActivity] = useState(null)
  const [completedActivities, setCompletedActivities] = useState(new Set())
  const [currentStep, setCurrentStep] = useState(0)
  const [isActive, setIsActive] = useState(false)

  const activities = [
    {
      id: 'breathing',
      title: '🌬️ Deep Breathing Exercise',
      description: 'Calm your nervous system with guided breathing',
      duration: '5-10 minutes',
      difficulty: 'Beginner',
      category: 'Anxiety Relief',
      benefits: ['Reduces anxiety', 'Lowers heart rate', 'Improves focus'],
      steps: [
        'Find a comfortable seated or lying position',
        'Close your eyes or soften your gaze',
        'Place one hand on your chest, one on your belly',
        'Breathe in slowly through your nose for 4 counts',
        'Feel your belly rise more than your chest',
        'Hold your breath gently for 4 counts',
        'Exhale slowly through your mouth for 6 counts',
        'Let your belly fall as you breathe out',
        'Repeat this cycle 8-10 times',
        'Notice how you feel when you finish'
      ]
    },
    {
      id: 'grounding',
      title: '🏃‍♀️ 5-4-3-2-1 Grounding Technique',
      description: 'Use your senses to stay present and reduce anxiety',
      duration: '3-5 minutes',
      difficulty: 'Beginner',
      category: 'Mindfulness',
      benefits: ['Reduces panic', 'Increases awareness', 'Grounds in present'],
      steps: [
        'Sit comfortably and take a deep breath',
        'Look around and name 5 things you can SEE',
        'Notice 4 things you can TOUCH around you',
        'Listen for 3 things you can HEAR',
        'Identify 2 things you can SMELL',
        'Notice 1 thing you can TASTE',
        'Take another deep breath',
        'Notice how much calmer you feel'
      ]
    },
    {
      id: 'gratitude',
      title: '🙏 Gratitude Practice',
      description: 'Shift focus to positive aspects of your life',
      duration: '10-15 minutes',
      difficulty: 'Beginner',
      category: 'Mood Boost',
      benefits: ['Improves mood', 'Increases positivity', 'Builds resilience'],
      steps: [
        'Get comfortable with a journal or your thoughts',
        'Think of 3 things you’re grateful for today',
        'Spend 1-2 minutes reflecting on why each matters',
        'Write them down if possible',
        'Consider telling someone how you feel',
        'Notice how gratitude feels in your body'
      ]
    },
    {
      id: 'progressive',
      title: '💆‍♀️ Progressive Muscle Relaxation',
      description: 'Release physical tension throughout your body',
      duration: '15-20 minutes',
      difficulty: 'Intermediate',
      category: 'Stress Relief',
      benefits: ['Reduces tension', 'Improves sleep', 'Lowers stress'],
      steps: [
        'Lie down comfortably and close your eyes',
        'Tense toes for 5s then release for 10s',
        'Move to calves, thighs, abdomen, arms, shoulders, neck, face',
        'Tense each group for 5s, release and notice relaxation',
        'Finish with head and whole-body tension for 5s',
        'Release and rest for 2 minutes'
      ]
    },
    {
      id: 'mindful-walk',
      title: '🚶‍♂️ Mindful Walking Meditation',
      description: 'Connect with body and surroundings through movement',
      duration: '10-30 minutes',
      difficulty: 'Beginner',
      category: 'Mindfulness',
      benefits: ['Increases awareness', 'Gentle exercise', 'Reduces rumination'],
      steps: [
        'Choose a quiet path',
        'Walk slower than usual, focus on each step',
        'Notice sensations in your feet and legs',
        'Observe surroundings without judgment',
        'If the mind wanders, gently return to steps',
        'Finish by standing still and taking 3 deep breaths'
      ]
    },
    {
      id: 'self-compassion',
      title: '💖 Self-Compassion Break',
      description: 'Practice kindness and understanding toward yourself',
      duration: '5-10 minutes',
      difficulty: 'Intermediate',
      category: 'Self-Care',
      benefits: ['Reduces self-criticism', 'Increases self-acceptance', 'Builds resilience'],
      steps: [
        'Sit comfortably and place hand on your heart',
        'Acknowledge: “This is a moment of difficulty”',
        'Remember: “Difficulty is part of life”',
        'Offer yourself kindness: “May I be kind to myself”',
        'Ask: “What do I need right now?”',
        'Speak to yourself as a friend',
        'End with “May I give myself the compassion I need”'
      ]
    }
  ]

  const handleStartActivity = (activity) => {
    setSelectedActivity(activity)
    setCurrentStep(0)
    setIsActive(false)
  }

  const handleStartGuided = () => {
    setIsActive(true)
    setCurrentStep(0)
  }

  const handleStepComplete = () => {
    if (currentStep < selectedActivity.steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      setCompletedActivities(prev => new Set(prev).add(selectedActivity.id))
      alert(`🎉 You've completed the "${selectedActivity.title}" activity. Great job! 💙`)
      setSelectedActivity(null)
      setIsActive(false)
      setCurrentStep(0)
    }
  }

  const ActivityCard = ({ activity }) => (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-semibold text-lg">{activity.title}</h3>
        {completedActivities.has(activity.id) && (
          <span className="text-green-600 text-sm font-medium">✅ Completed</span>
        )}
      </div>
      <p className="text-gray-600 text-sm mb-4">{activity.description}</p>
      <div className="flex items-center space-x-3 text-sm mb-4">
        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full">⏱️ {activity.duration}</span>
        <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full">{activity.category}</span>
      </div>
      <button
        onClick={() => handleStartActivity(activity)}
        className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors"
      >
        Start Activity
      </button>
    </div>
  )

  const ActivityModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-2xl font-semibold">{selectedActivity.title}</h3>
            <button
              onClick={() => {
                setSelectedActivity(null)
                setIsActive(false)
              }}
              className="text-gray-500 hover:text-gray-700 text-xl font-bold"
            >
              ✕
            </button>
          </div>
          {!isActive ? (
            <>
              <ol className="space-y-2 mb-4 text-sm">
                {selectedActivity.steps.map((step, i) => (
                  <li key={i} className="flex">
                    <span className="bg-blue-100 text-blue-800 rounded-full w-6 h-6 flex items-center justify-center mr-3">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
              <button
                onClick={handleStartGuided}
                className="bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors"
              >
                Begin Guided Practice
              </button>
            </>
          ) : (
            <>
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-1">
                  <span>Step {currentStep + 1} of {selectedActivity.steps.length}</span>
                  <span>{Math.round(((currentStep + 1) / selectedActivity.steps.length) * 100)}% Complete</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${((currentStep + 1) / selectedActivity.steps.length) * 100}%` }}
                  />
                </div>
              </div>
              <p className="bg-blue-50 p-4 rounded mb-4 text-center">{selectedActivity.steps[currentStep]}</p>
              <button
                onClick={handleStepComplete}
                className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors"
              >
                {currentStep < selectedActivity.steps.length - 1 ? 'Next Step →' : 'Complete Activity 🎉'}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">🧘‍♀️ Self-Care Activities</h1>
      <p className="mb-6 text-gray-600">
        Welcome, {user?.firstName || user?.username}! Choose an activity to begin your self-care session.
      </p>
      {completedActivities.size > 0 && (
        <div className="mb-6 p-4 bg-green-50 rounded-md">
          You've completed {completedActivities.size}/{activities.length} activities. Keep going!
        </div>
      )}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {activities.map(activity => (
          <ActivityCard key={activity.id} activity={activity} />
        ))}
      </div>
      {selectedActivity && <ActivityModal />}
    </div>
  )
}

export default SelfCare
