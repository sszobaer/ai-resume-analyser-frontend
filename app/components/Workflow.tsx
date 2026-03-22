import React from 'react'

const Workflow = () => {
    return (
        <div>
            <section className="bg-gray-900 text-gray-100 py-20">
                <div className="max-w-6xl mx-auto text-center">
                    <h2 className="text-4xl font-bold mb-4">How It Works</h2>
                    <p className="text-gray-400 mb-12">Three simple steps to optimize your resume for any job</p>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-gray-800 p-8 rounded-xl shadow-lg hover:shadow-xl transition">
                            <div className="w-12 h-12 mb-4 mx-auto bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-xl">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v16h16V4H4z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-2 text-center">Upload Resume</h3>
                            <p className="text-gray-400 text-center">Drop your resume (PDF or DOC) and paste the job description you're targeting.</p>
                        </div>

                        <div className="bg-gray-800 p-8 rounded-xl shadow-lg hover:shadow-xl transition">
                            <div className="w-12 h-12 mb-4 mx-auto bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-xl">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c1.657 0 3-1.343 3-3S13.657 2 12 2 9 3.343 9 5s1.343 3 3 3zM12 14c-2.67 0-8 1.335-8 4v2h16v-2c0-2.665-5.33-4-8-4z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-2 text-center">AI Analysis</h3>
                            <p className="text-gray-400 text-center">Our AI compares your resume against the job requirements in seconds.</p>
                        </div>

                        <div className="bg-gray-800 p-8 rounded-xl shadow-lg hover:shadow-xl transition">
                            <div className="w-12 h-12 mb-4 mx-auto bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-xl">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-2 text-center">Get Results</h3>
                            <p className="text-gray-400 text-center">Receive your job fit score and actionable recommendations to improve.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Workflow
