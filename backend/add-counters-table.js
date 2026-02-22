// Migration script to add counters table for diary number sequencing
const db = require('./src/config/database');

async function addCountersTable() {
    try {
        console.log('🔧 Adding counters table for diary number sequencing...');
        
        // Create counters table
        await db.query(`
            CREATE TABLE IF NOT EXISTS counters (
                id SERIAL PRIMARY KEY,
                counter_name VARCHAR(50) UNIQUE NOT NULL,
                year INT NOT NULL,
                current_value INT DEFAULT 0,
                created_at TIMESTAMP DEFAULT NOW(),
                updated_at TIMESTAMP DEFAULT NOW(),
                UNIQUE(counter_name, year)
            )
        `);
        
        console.log('✅ Counters table created successfully');
        
        // Create index
        await db.query(`
            CREATE INDEX IF NOT EXISTS idx_counters_name_year 
            ON counters(counter_name, year)
        `);
        
        console.log('✅ Index created successfully');
        
        // Initialize diary_number counter for current year
        const currentYear = new Date().getFullYear();
        await db.query(`
            INSERT INTO counters (counter_name, year, current_value)
            VALUES ('diary_number', $1, 0)
            ON CONFLICT (counter_name, year) DO NOTHING
        `, [currentYear]);
        
        console.log(`✅ Initialized diary_number counter for year ${currentYear}`);
        
        console.log('\n🎉 Migration completed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Migration failed:', error);
        process.exit(1);
    }
}

addCountersTable();
