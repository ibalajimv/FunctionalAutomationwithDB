const { queryDB } = require('./tests/utils/postgresHelper');
const DB_CONFIG = require('./tests/config/database');

async function testConnection() {
  console.log('🔌 Testing database connection...');
  console.log('Host:', DB_CONFIG.host);
  console.log('Database:', DB_CONFIG.database);
  console.log('User:', DB_CONFIG.user);
  console.log('Port:', DB_CONFIG.port);
  console.log('SSL:', DB_CONFIG.ssl ? 'Enabled' : 'Disabled');
  console.log('');

  try {
    // Test 1: Check PostgreSQL version
    console.log('📊 Test 1: Checking PostgreSQL version...');
    const versionResult = await queryDB('SELECT version();', []);
    console.log('✅ Connection successful!');
    console.log('PostgreSQL version:', versionResult[0].version.split(',')[0]);
    console.log('');

    // Test 2: List all tables in the database
    console.log('📋 Test 2: Listing tables in database...');
    const tablesQuery = `
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      ORDER BY table_name;
    `;
    const tables = await queryDB(tablesQuery, []);
    console.log(`✅ Found ${tables.length} table(s):`);
    tables.forEach((table, index) => {
      console.log(`   ${index + 1}. ${table.table_name}`);
    });
    console.log('');

    // Test 3: Check if 'agents' table exists (common table name)
    console.log('🔍 Test 3: Checking for common tables...');
    const commonTables = ['agents', 'users', 'organizations', 'tasks'];
    for (const tableName of commonTables) {
      const tableExists = tables.some(t => t.table_name === tableName);
      if (tableExists) {
        const countQuery = `SELECT COUNT(*) as count FROM ${tableName}`;
        const countResult = await queryDB(countQuery, []);
        console.log(`   ✅ Table "${tableName}" exists with ${countResult[0].count} record(s)`);
      } else {
        console.log(`   ⚠️  Table "${tableName}" not found`);
      }
    }

    console.log('');
    console.log('✅ All connection tests passed!');
    console.log('🎉 Database is ready to use in your tests.');

  } catch (error) {
    console.error('');
    console.error('❌ Connection failed!');
    console.error('Error:', error.message);
    console.error('');
    console.error('Troubleshooting tips:');
    console.error('1. Verify the database credentials are correct');
    console.error('2. Check if the database server is accessible');
    console.error('3. Verify network connectivity and firewall settings');
    console.error('4. AWS RDS may require:');
    console.error('   - VPN connection');
    console.error('   - Your IP address to be whitelisted in security groups');
    console.error('   - Specific network access (e.g., company network)');
    console.error('5. Try connecting from AWS EC2 instance or bastion host');
    console.error('6. Check AWS RDS security group inbound rules');
    console.error('');
    console.error('To test connection manually:');
    console.error('psql -h qs-test-ec1-test-rds-v2.cnycc4ekqugt.eu-central-1.rds.amazonaws.com -U testuser -d postgres');
    process.exit(1);
  }
}

// Run the test
testConnection();

