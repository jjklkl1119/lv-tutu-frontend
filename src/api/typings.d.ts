declare namespace API {
  type BaseResponseBoolean = {
    code?: number
    data?: boolean
    message?: string
    description?: string
  }

  type BaseResponseCreateImageOutPaintingVO = {
    code?: number
    data?: CreateImageOutPaintingVO
    message?: string
    description?: string
  }

  type BaseResponseGetImageOutPaintingVO = {
    code?: number
    data?: GetImageOutPaintingVO
    message?: string
    description?: string
  }

  type BaseResponseInteger = {
    code?: number
    data?: number
    message?: string
    description?: string
  }

  type BaseResponseListSpace = {
    code?: number
    data?: Space[]
    message?: string
    description?: string
  }

  type BaseResponseListSpaceCategoryAnalyzeVO = {
    code?: number
    data?: SpaceCategoryAnalyzeVO[]
    message?: string
    description?: string
  }

  type BaseResponseListSpaceLevelVO = {
    code?: number
    data?: SpaceLevelVO[]
    message?: string
    description?: string
  }

  type BaseResponseListSpacePicSizeAnalyzeVO = {
    code?: number
    data?: SpacePicSizeAnalyzeVO[]
    message?: string
    description?: string
  }

  type BaseResponseListSpaceTagsAnalyzeVO = {
    code?: number
    data?: SpaceTagsAnalyzeVO[]
    message?: string
    description?: string
  }

  type BaseResponseListSpaceUserAnalyzeVO = {
    code?: number
    data?: SpaceUserAnalyzeVO[]
    message?: string
    description?: string
  }

  type BaseResponseLoginUserVO = {
    code?: number
    data?: LoginUserVO
    message?: string
    description?: string
  }

  type BaseResponseLong = {
    code?: number
    data?: number
    message?: string
    description?: string
  }

  type BaseResponsePagePicture = {
    code?: number
    data?: PagePicture
    message?: string
    description?: string
  }

  type BaseResponsePagePictureVO = {
    code?: number
    data?: PagePictureVO
    message?: string
    description?: string
  }

  type BaseResponsePageSpace = {
    code?: number
    data?: PageSpace
    message?: string
    description?: string
  }

  type BaseResponsePageSpaceVO = {
    code?: number
    data?: PageSpaceVO
    message?: string
    description?: string
  }

  type BaseResponsePageUserVO = {
    code?: number
    data?: PageUserVO
    message?: string
    description?: string
  }

  type BaseResponsePicture = {
    code?: number
    data?: Picture
    message?: string
    description?: string
  }

  type BaseResponsePictureTagAndCategory = {
    code?: number
    data?: PictureTagAndCategory
    message?: string
    description?: string
  }

  type BaseResponsePictureVO = {
    code?: number
    data?: PictureVO
    message?: string
    description?: string
  }

  type BaseResponseSpace = {
    code?: number
    data?: Space
    message?: string
    description?: string
  }

  type BaseResponseSpaceUsageAnalyzeVO = {
    code?: number
    data?: SpaceUsageAnalyzeVO
    message?: string
    description?: string
  }

  type BaseResponseSpaceVO = {
    code?: number
    data?: SpaceVO
    message?: string
    description?: string
  }

  type BaseResponseString = {
    code?: number
    data?: string
    message?: string
    description?: string
  }

  type CreateAiImageOutPaintingDTO = {
    pictureId?: number
    parameters?: Parameters
  }

  type CreateImageOutPaintingVO = {
    output?: Output
    requestId?: string
    code?: string
    message?: string
  }

  type DeleteRequest = {
    id?: number
  }

  type getAiImageOutPaintingParams = {
    taskId: string
  }

  type GetImageOutPaintingVO = {
    requestId?: string
    output?: Output
    usage?: Usage
    code?: string
    message?: string
  }

  type getPictureByIdParams = {
    id: number
  }

  type getPictureVOByIdParams = {
    id: number
  }

  type getSpaceByIdParams = {
    id: number
  }

  type getSpaceVOByIdParams = {
    id: number
  }

  type LoginUserVO = {
    id?: number
    userAccount?: string
    userName?: string
    userAvatar?: string
    userProfile?: string
    userRole?: string
    editTime?: string
    createTime?: string
  }

  type OrderItem = {
    column?: string
    asc?: boolean
  }

  type Output = {
    taskId?: string
    taskStatus?: string
  }

  type PagePicture = {
    records?: Picture[]
    total?: number
    size?: number
    current?: number
    orders?: OrderItem[]
    optimizeCountSql?: PagePicture
    searchCount?: PagePicture
    optimizeJoinOfCountSql?: boolean
    maxLimit?: number
    countId?: string
    pages?: number
  }

  type PagePictureVO = {
    records?: PictureVO[]
    total?: number
    size?: number
    current?: number
    orders?: OrderItem[]
    optimizeCountSql?: PagePictureVO
    searchCount?: PagePictureVO
    optimizeJoinOfCountSql?: boolean
    maxLimit?: number
    countId?: string
    pages?: number
  }

  type PageSpace = {
    records?: Space[]
    total?: number
    size?: number
    current?: number
    orders?: OrderItem[]
    optimizeCountSql?: PageSpace
    searchCount?: PageSpace
    optimizeJoinOfCountSql?: boolean
    maxLimit?: number
    countId?: string
    pages?: number
  }

  type PageSpaceVO = {
    records?: SpaceVO[]
    total?: number
    size?: number
    current?: number
    orders?: OrderItem[]
    optimizeCountSql?: PageSpaceVO
    searchCount?: PageSpaceVO
    optimizeJoinOfCountSql?: boolean
    maxLimit?: number
    countId?: string
    pages?: number
  }

  type PageUserVO = {
    records?: UserVO[]
    total?: number
    size?: number
    current?: number
    orders?: OrderItem[]
    optimizeCountSql?: PageUserVO
    searchCount?: PageUserVO
    optimizeJoinOfCountSql?: boolean
    maxLimit?: number
    countId?: string
    pages?: number
  }

  type Parameters = {
    angle?: number
    outputRatio?: string
    topOffset?: number
    bottomOffset?: number
    leftOffset?: number
    rightOffset?: number
    bestQuality?: boolean
    limitImageSize?: boolean
    addWatermark?: boolean
    xscale?: number
    yscale?: number
    x_scale?: number
    y_scale?: number
  }

  type Picture = {
    id?: number
    url?: string
    name?: string
    introduction?: string
    category?: string
    tags?: string
    picColor?: string
    picSize?: number
    picWidth?: number
    picHeight?: number
    picScale?: number
    picFormat?: string
    userId?: number
    createTime?: string
    editTime?: string
    updateTime?: string
    isDelete?: number
    reviewStatus?: number
    reviewMessage?: string
    reviewerId?: number
    reviewTime?: string
    thumbnailUrl?: string
    compressedUrl?: string
    spaceId?: number
  }

  type PictureEditByBatchDTO = {
    id?: number[]
    nameRule?: string
    introduction?: string
    category?: string
    tags?: string[]
    spaceId?: number
  }

  type PictureEditDTO = {
    id?: number
    name?: string
    introduction?: string
    category?: string
    tags?: string[]
  }

  type PictureQueryDTO = {
    pageNum?: number
    pageSize?: number
    sortField?: string
    sortOrder?: string
    id?: number
    name?: string
    introduction?: string
    category?: string
    tags?: string[]
    picSize?: number
    picWidth?: number
    picHeight?: number
    picScale?: number
    picFormat?: string
    userId?: number
    searchText?: string
    reviewStatus?: number
    reviewMessage?: string
    reviewerId?: number
    spaceId?: number
    startCreateTime?: string
    picColor?: string
  }

  type PictureReviewDTO = {
    id?: number
    reviewStatus?: number
    reviewMessage?: string
  }

  type PictureTagAndCategory = {
    tags?: string[]
    categories?: string[]
  }

  type PictureUpdateDTO = {
    id?: number
    name?: string
    introduction?: string
    category?: string
    tags?: string[]
  }

  type PictureUploadByBatchDTO = {
    searchText?: string
    count?: number
    picName?: string
    introduction?: string
    category?: string
    tags?: string[]
  }

  type PictureUploadDTO = {
    id?: number
    fileUrl?: string
    spaceId?: number
  }

  type PictureVO = {
    id?: number
    url?: string
    name?: string
    introduction?: string
    tags?: string[]
    category?: string
    picColor?: string
    picSize?: number
    picWidth?: number
    picHeight?: number
    picScale?: number
    picFormat?: string
    userId?: number
    spaceId?: number
    createTime?: string
    editTime?: string
    user?: UserVO
    thumbnailUrl?: string
    compressedUrl?: string
    reviewStatus?: number
  }

  type Space = {
    id?: number
    spaceName?: string
    spaceLevel?: number
    maxSize?: number
    maxCount?: number
    totalSize?: number
    totalCount?: number
    userId?: number
    createTime?: string
    editTime?: string
    updateTime?: string
    isDelete?: number
  }

  type SpaceAddDTO = {
    spaceName?: string
    spaceLevel?: number
  }

  type SpaceCategoryAnalyzeDTO = {
    spaceId?: number
    queryPublic?: boolean
    queryAll?: boolean
  }

  type SpaceCategoryAnalyzeVO = {
    category?: string
    count?: number
    totalSize?: number
  }

  type SpaceEditDTO = {
    id?: number
    spaceName?: string
  }

  type SpaceLevelVO = {
    value?: number
    text?: string
    maxCount?: number
    maxSize?: number
  }

  type SpacePicSizeAnalyzeDTO = {
    spaceId?: number
    queryPublic?: boolean
    queryAll?: boolean
  }

  type SpacePicSizeAnalyzeVO = {
    sizeRange?: string
    count?: number
  }

  type SpaceQueryDTO = {
    pageNum?: number
    pageSize?: number
    sortField?: string
    sortOrder?: string
    id?: number
    spaceName?: string
    spaceLevel?: number
    userId?: number
  }

  type SpaceRankAnalyzeDTO = {
    topNum?: number
  }

  type SpaceTagsAnalyzeDTO = {
    spaceId?: number
    queryPublic?: boolean
    queryAll?: boolean
  }

  type SpaceTagsAnalyzeVO = {
    tag?: string
    count?: number
  }

  type SpaceUpdateDTO = {
    id?: number
    spaceName?: string
    spaceLevel?: number
    maxSize?: number
    maxCount?: number
  }

  type SpaceUsageAnalyzeDTO = {
    spaceId?: number
    queryPublic?: boolean
    queryAll?: boolean
  }

  type SpaceUsageAnalyzeVO = {
    usedSize?: number
    maxSize?: number
    sizeUsageRatio?: number
    usedCount?: number
    maxCount?: number
    countUsageRatio?: number
  }

  type SpaceUserAnalyzeDTO = {
    spaceId?: number
    queryPublic?: boolean
    queryAll?: boolean
    userId?: number
    timeDimension?: string
  }

  type SpaceUserAnalyzeVO = {
    period?: string
    count?: number
  }

  type SpaceVO = {
    id?: number
    spaceName?: string
    spaceLevel?: number
    maxSize?: number
    maxCount?: number
    totalSize?: number
    totalCount?: number
    userId?: number
    createTime?: string
    editTime?: string
    user?: UserVO
  }

  type testDownloadFileParams = {
    filepath: string
  }

  type uploadPictureParams = {
    id?: number
    spaceId?: number
  }

  type Usage = {
    imageCount?: number
  }

  type UserAddDTO = {
    userAccount?: string
    userPassword?: string
    userName?: string
    userAvatar?: string
    userProfile?: string
    userRole?: string
  }

  type UserEditDTO = {
    id?: number
    userName?: string
    userProfile?: string
    userAvatar?: string
  }

  type UserLoginDTO = {
    userAccount?: string
    userPassword?: string
  }

  type UserQueryDTO = {
    pageNum?: number
    pageSize?: number
    sortField?: string
    sortOrder?: string
    id?: number
    userAccount?: string
    userName?: string
    userProfile?: string
    userRole?: string
  }

  type UserRegisterDTO = {
    userAccount?: string
    userPassword?: string
    checkPassword?: string
  }

  type UserUpdateDTO = {
    id?: number
    userAccount?: string
    userName?: string
    password?: string
    userProfile?: string
    userRole?: string
  }

  type UserVO = {
    id?: number
    userAccount?: string
    userName?: string
    userAvatar?: string
    userProfile?: string
    userRole?: string
    editTime?: string
    createTime?: string
  }
}
