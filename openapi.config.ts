import { generateService } from '@umijs/openapi'
generateService({
  requestLibPath: "import request from '@/request'",
  schemaPath: 'http://localhost:8080/api/v3/api-docs/default', // Swagger 2.0 或 OpenAPI 3.0 的地址
  serversPath: './src', // 生成的文件夹的路径
})
