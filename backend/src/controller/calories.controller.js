const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

async function recordDailyCalories(req, res) {
    if (!req.body) {
        return res.status(400).json({ message: "Request body is missing" });
    }

    const { customerId, calories, date } = req.body;

    if (!customerId || calories === undefined || !date) {
        return res.status(400).json({ message: "Missing required fields: customerId, calories, or date" });
    }

    try {
        const { data: existingData, error: fetchError } = await supabase
            .from('customer_calories')
            .select('*')
            .eq('customer_id', customerId)
            .eq('record_date', date);

        if (fetchError) {
            return res.status(500).json({ message: "Error checking existing calories data", error: fetchError.message });
        }

        let resultData;
        let resultError;

        if (existingData && existingData.length > 0) {
            const newTotalCalories = existingData[0].calories + Number(calories);
            const response = await supabase
                .from('customer_calories')
                .update({ calories: newTotalCalories })
                .eq('customer_id', customerId)
                .eq('record_date', date)
                .select();
            resultData = response.data;
            resultError = response.error;
        } else {
            const response = await supabase
                .from('customer_calories')
                .insert([{ customer_id: customerId, calories: Number(calories), record_date: date }])
                .select();
            resultData = response.data;
            resultError = response.error;
        }

        if (resultError) {
            return res.status(500).json({ message: "Error saving calories data", error: resultError.message });
        }

        return res.status(200).json({ message: "Calories recorded successfully", data: resultData });
    } catch (err) {
        return res.status(500).json({ message: "Server error", error: err.message });
    }
}

async function getDailyCalories(req, res) {
    const { customerId, date } = req.query;

    if (!customerId || !date) {
        return res.status(400).json({ message: "Missing required query parameters: customerId or date" });
    }

    try {
        const { data, error } = await supabase
            .from('customer_calories')
            .select('*')
            .eq('customer_id', customerId)
            .eq('record_date', date);

        if (error) {
            return res.status(500).json({ message: "Error fetching calories data", error: error.message });
        }

        // Return existing daily data or default to 0 calories if not found
        const dailyData = data && data.length > 0 
            ? data[0] 
            : { customer_id: customerId, record_date: date, calories: 0 };

        return res.status(200).json({ message: "Calories fetched successfully", data: dailyData });
    } catch (err) {
        return res.status(500).json({ message: "Server error", error: err.message });
    }
}

module.exports = { recordDailyCalories, getDailyCalories };