'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, TrendingUp, TrendingDown, AlertCircle, RefreshCw, Sparkles } from 'lucide-react';
import type { ChurnInput, ChurnPrediction } from '@/types/prediction';

const PRESETS = {
  lowRisk: {
    CreditScore: 750,
    Geography: 'Germany',
    Gender: 'Female',
    Age: 35,
    Tenure: 8,
    Balance: 150000,
    NumOfProducts: 3,
    HasCrCard: true,
    IsActiveMember: true,
    EstimatedSalary: 85000,
  },
  highRisk: {
    CreditScore: 450,
    Geography: 'France',
    Gender: 'Male',
    Age: 55,
    Tenure: 1,
    Balance: 0,
    NumOfProducts: 1,
    HasCrCard: false,
    IsActiveMember: false,
    EstimatedSalary: 35000,
  },
};

export default function PredictionForm() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ChurnPrediction | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState<ChurnInput>({
    CreditScore: 600,
    Geography: 'France',
    Gender: 'Female',
    Age: 40,
    Tenure: 5,
    Balance: 120000,
    NumOfProducts: 2,
    HasCrCard: true,
    IsActiveMember: true,
    EstimatedSalary: 70000,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        throw new Error('Prediction failed');
      }

      const data = await res.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? Number(value) : 
              type === 'checkbox' ? (e.target as HTMLInputElement).checked : 
              value,
    }));
  };

  const handleReset = () => {
    setFormData({
      CreditScore: 600,
      Geography: 'France',
      Gender: 'Female',
      Age: 40,
      Tenure: 5,
      Balance: 120000,
      NumOfProducts: 2,
      HasCrCard: true,
      IsActiveMember: true,
      EstimatedSalary: 70000,
    });
    setResult(null);
    setError(null);
  };

  const loadPreset = (preset: 'lowRisk' | 'highRisk') => {
    setFormData(PRESETS[preset]);
    setResult(null);
    setError(null);
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8 h-full">
      {/* Form Section */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        className="backdrop-blur-xl bg-slate-900/40 border border-slate-700/50 rounded-2xl p-8 shadow-2xl overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Customer Details
          </h2>
          
          <motion.button
            type="button"
            onClick={handleReset}
            whileHover={{ scale: 1.05, rotate: 180 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-purple-500 transition-all"
            title="Reset form"
          >
            <RefreshCw className="w-5 h-5 text-slate-400" />
          </motion.button>
        </div>

        {/* Preset Buttons */}
        <div className="flex gap-3 mb-6">
          <motion.button
            type="button"
            onClick={() => loadPreset('lowRisk')}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 px-4 py-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-xl text-sm text-green-400 hover:border-green-500 transition-all flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            Low Risk Example
          </motion.button>
          
          <motion.button
            type="button"
            onClick={() => loadPreset('highRisk')}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 px-4 py-2 bg-gradient-to-r from-red-500/20 to-orange-500/20 border border-red-500/30 rounded-xl text-sm text-red-400 hover:border-red-500 transition-all flex items-center justify-center gap-2"
          >
            <AlertCircle className="w-4 h-4" />
            High Risk Example
          </motion.button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {/* Credit Score */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Credit Score
              </label>
              <input
                type="number"
                name="CreditScore"
                value={formData.CreditScore}
                onChange={handleChange}
                min="0"
                max="1000"
                className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
              />
            </div>

            {/* Geography */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Geography
              </label>
              <select
                name="Geography"
                value={formData.Geography}
                onChange={handleChange}
                className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
              >
                <option>France</option>
                <option>Germany</option>
                <option>Spain</option>
              </select>
            </div>

            {/* Gender */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Gender
              </label>
              <select
                name="Gender"
                value={formData.Gender}
                onChange={handleChange}
                className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
              >
                <option>Female</option>
                <option>Male</option>
              </select>
            </div>

            {/* Age */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Age
              </label>
              <input
                type="number"
                name="Age"
                value={formData.Age}
                onChange={handleChange}
                min="0"
                max="120"
                className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
              />
            </div>

            {/* Tenure */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Tenure (years)
              </label>
              <input
                type="number"
                name="Tenure"
                value={formData.Tenure}
                onChange={handleChange}
                min="0"
                max="50"
                className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
              />
            </div>

            {/* Balance */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Balance
              </label>
              <input
                type="number"
                name="Balance"
                value={formData.Balance}
                onChange={handleChange}
                min="0"
                step="0.01"
                className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
              />
            </div>

            {/* Number of Products */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Products
              </label>
              <input
                type="number"
                name="NumOfProducts"
                value={formData.NumOfProducts}
                onChange={handleChange}
                min="0"
                max="10"
                className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
              />
            </div>

            {/* Estimated Salary */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Salary
              </label>
              <input
                type="number"
                name="EstimatedSalary"
                value={formData.EstimatedSalary}
                onChange={handleChange}
                min="0"
                step="0.01"
                className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
              />
            </div>
          </div>

          {/* Checkboxes */}
          <div className="flex gap-6 pt-2">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                name="HasCrCard"
                checked={formData.HasCrCard}
                onChange={(e) => setFormData(prev => ({ ...prev, HasCrCard: e.target.checked }))}
                className="w-5 h-5 rounded bg-slate-800/50 border-slate-700 text-purple-500 focus:ring-purple-500 cursor-pointer"
              />
              <span className="text-sm text-slate-300 group-hover:text-white transition-colors">Has Credit Card</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                name="IsActiveMember"
                checked={formData.IsActiveMember}
                onChange={(e) => setFormData(prev => ({ ...prev, IsActiveMember: e.target.checked }))}
                className="w-5 h-5 rounded bg-slate-800/50 border-slate-700 text-purple-500 focus:ring-purple-500 cursor-pointer"
              />
              <span className="text-sm text-slate-300 group-hover:text-white transition-colors">Active Member</span>
            </label>
          </div>

          {/* Submit Button */}
          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full mt-6 px-6 py-3.5 bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-purple-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing...
              </>
            ) : (
              'Predict Churn'
            )}
          </motion.button>
        </form>
      </motion.div>

      {/* Result Section */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        className="backdrop-blur-xl bg-slate-900/40 border border-slate-700/50 rounded-2xl p-8 shadow-2xl flex items-center justify-center"
      >
        <AnimatePresence mode="wait">
          {error && (
            <motion.div
              key="error"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="text-center"
            >
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-red-500/20 flex items-center justify-center">
                <AlertCircle className="w-10 h-10 text-red-400" />
              </div>
              <p className="text-red-400 font-medium">{error}</p>
            </motion.div>
          )}

          {!result && !error && !loading && (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center text-slate-400"
            >
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-slate-800/50 flex items-center justify-center">
                <TrendingUp className="w-10 h-10 text-slate-600" />
              </div>
              <p>Fill the form and click predict to see results</p>
            </motion.div>
          )}

          {result && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.8, rotateY: -90 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ type: "spring", duration: 0.7 }}
              className="text-center w-full"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className={`
                  w-32 h-32 mx-auto mb-6 rounded-full flex items-center justify-center
                  ${result.prediction === 1 
                    ? 'bg-gradient-to-br from-red-500 to-orange-500' 
                    : 'bg-gradient-to-br from-green-500 to-emerald-500'
                  }
                  shadow-2xl
                `}
              >
                {result.prediction === 1 ? (
                  <TrendingDown className="w-16 h-16 text-white" />
                ) : (
                  <TrendingUp className="w-16 h-16 text-white" />
                )}
              </motion.div>

              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-3xl font-bold mb-2 text-white"
              >
                {result.prediction === 1 ? 'High Risk' : 'Low Risk'}
              </motion.h3>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-slate-400 mb-6"
              >
                Churn Probability
              </motion.p>

              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, type: "spring" }}
                className="text-6xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-8"
              >
                {(result.probability * 100).toFixed(1)}%
              </motion.div>

              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="w-full h-3 bg-slate-800 rounded-full overflow-hidden"
              >
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${result.probability * 100}%` }}
                  transition={{ delay: 0.8, duration: 1, ease: "easeOut" }}
                  className={`h-full rounded-full ${
                    result.prediction === 1
                      ? 'bg-gradient-to-r from-red-500 to-orange-500'
                      : 'bg-gradient-to-r from-green-500 to-emerald-500'
                  }`}
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
